/**
 * Gerador leve de QR Code (ISO/IEC 18004, modo Byte, correção nível M, versões 1 a 14).
 * 100% client-side, sem dependências externas.
 */

interface VersaoConfig {
  ecPerBlock: number;
  grupos: ReadonlyArray<readonly [blocos: number, dataCw: number]>;
  alinhamento: readonly number[];
}

// Tabela oficial ISO/IEC 18004 para nível M (versões 1 a 14 — até 362 bytes UTF-8)
const VERSOES_M: Record<number, VersaoConfig> = {
  1: { ecPerBlock: 10, grupos: [[1, 16]], alinhamento: [] },
  2: { ecPerBlock: 16, grupos: [[1, 28]], alinhamento: [6, 18] },
  3: { ecPerBlock: 26, grupos: [[1, 44]], alinhamento: [6, 22] },
  4: { ecPerBlock: 18, grupos: [[2, 32]], alinhamento: [6, 26] },
  5: { ecPerBlock: 24, grupos: [[2, 43]], alinhamento: [6, 30] },
  6: { ecPerBlock: 16, grupos: [[4, 27]], alinhamento: [6, 34] },
  7: { ecPerBlock: 18, grupos: [[4, 31]], alinhamento: [6, 22, 38] },
  8: { ecPerBlock: 22, grupos: [[2, 38], [2, 39]], alinhamento: [6, 24, 42] },
  9: { ecPerBlock: 22, grupos: [[3, 36], [2, 37]], alinhamento: [6, 26, 46] },
  10: { ecPerBlock: 26, grupos: [[4, 43], [1, 44]], alinhamento: [6, 28, 50] },
  11: { ecPerBlock: 30, grupos: [[1, 50], [4, 51]], alinhamento: [6, 30, 54] },
  12: { ecPerBlock: 22, grupos: [[6, 36], [2, 37]], alinhamento: [6, 32, 58] },
  13: { ecPerBlock: 22, grupos: [[8, 37], [1, 38]], alinhamento: [6, 34, 62] },
  14: { ecPerBlock: 24, grupos: [[4, 40], [5, 41]], alinhamento: [6, 26, 46, 66] },
};

// Tabelas de log/exp em GF(256) com polinômio primitivo 0x11D
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEc(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(data.length + ecCount);
  res.set(data, 0);
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

function totalDataCodewords(cfg: VersaoConfig): number {
  return cfg.grupos.reduce((acc, [blocos, cw]) => acc + blocos * cw, 0);
}

function escolherVersao(byteLen: number): number {
  for (let v = 1; v <= 14; v++) {
    const cfg = VERSOES_M[v];
    const totalBits = totalDataCodewords(cfg) * 8;
    const headerBits = 4 + (v >= 10 ? 16 : 8);
    if (headerBits + byteLen * 8 <= totalBits) {
      return v;
    }
  }
  throw new Error('Conteúdo Pix excede o tamanho máximo suportado pelo gerador.');
}

function codificarDados(bytes: Uint8Array, versao: number, cfg: VersaoConfig): number[] {
  const totalCw = totalDataCodewords(cfg);
  const totalBits = totalCw * 8;
  const bits: number[] = [];

  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  // Modo Byte (0100) + contagem de bytes
  pushBits(0b0100, 4);
  pushBits(bytes.length, versao >= 10 ? 16 : 8);
  for (const b of bytes) pushBits(b, 8);

  // Terminador (até 4 bits zero)
  const rest = Math.min(4, totalBits - bits.length);
  for (let i = 0; i < rest; i++) bits.push(0);

  // Alinhamento em múltiplo de 8 bits
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let b = 0; b < 8; b++) val = (val << 1) | bits[i + b];
    codewords.push(val);
  }

  // Padding 0xEC / 0x11
  let toggle = true;
  while (codewords.length < totalCw) {
    codewords.push(toggle ? 0xec : 0x11);
    toggle = !toggle;
  }

  // Divisão em blocos e cálculo de EC
  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let offset = 0;
  for (const [blocos, cw] of cfg.grupos) {
    for (let i = 0; i < blocos; i++) {
      const slice = Uint8Array.from(codewords.slice(offset, offset + cw));
      offset += cw;
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeEc(slice, cfg.ecPerBlock));
    }
  }

  // Intercalação de dados e EC
  const finalCw: number[] = [];
  const maxData = Math.max(...dataBlocks.map((b) => b.length));
  for (let i = 0; i < maxData; i++) {
    for (const blk of dataBlocks) {
      if (i < blk.length) finalCw.push(blk[i]);
    }
  }
  for (let i = 0; i < cfg.ecPerBlock; i++) {
    for (const blk of ecBlocks) {
      finalCw.push(blk[i]);
    }
  }

  return finalCw;
}

function criarMatrizBase(versao: number, alinhamento: readonly number[]): {
  size: number;
  modules: number[][];
  isFunction: boolean[][];
} {
  const size = 4 * versao + 17;
  const modules = Array.from({ length: size }, () => Array<number>(size).fill(0));
  const isFunction = Array.from({ length: size }, () => Array<boolean>(size).fill(false));

  const setFunc = (r: number, c: number, dark: boolean) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    modules[r][c] = dark ? 1 : 0;
    isFunction[r][c] = true;
  };

  // Finder patterns (7x7) + separador branco (8x8)
  const colocarFinder = (top: number, left: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = top + r;
        const cc = left + c;
        if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
        const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setFunc(rr, cc, inside && (border || center));
      }
    }
  };

  colocarFinder(0, 0);
  colocarFinder(0, size - 7);
  colocarFinder(size - 7, 0);

  // Padrões de alinhamento (5x5)
  for (const r of alinhamento) {
    for (const c of alinhamento) {
      if (isFunction[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setFunc(r + dr, c + dc, dark);
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    if (!isFunction[6][i]) setFunc(6, i, i % 2 === 0);
    if (!isFunction[i][6]) setFunc(i, 6, i % 2 === 0);
  }

  // Dark module fixo
  setFunc(4 * versao + 9, 8, true);

  // Reservar área de Format Info (ao redor dos finders)
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      isFunction[8][i] = true;
      isFunction[i][8] = true;
    }
  }
  for (let i = size - 8; i < size; i++) {
    isFunction[8][i] = true;
    if (i !== size - 8) isFunction[i][8] = true;
  }

  // Version Info (versões >= 7)
  if (versao >= 7) {
    let rem = versao;
    for (let i = 0; i < 12; i++) {
      rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    }
    const verBits = (versao << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = ((verBits >>> i) & 1) === 1;
      const a = Math.floor(i / 3);
      const b = (i % 3) + size - 11;
      setFunc(a, b, bit);
      setFunc(b, a, bit);
    }
  }

  return { size, modules, isFunction };
}

function colocarCodewords(
  size: number,
  modules: number[][],
  isFunction: boolean[][],
  codewords: number[],
): void {
  const bits: number[] = [];
  for (const cw of codewords) {
    for (let b = 7; b >= 0; b--) bits.push((cw >>> b) & 1);
  }

  let idx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let lr = 0; lr < 2; lr++) {
        const c = right - lr;
        if (!isFunction[r][c]) {
          modules[r][c] = idx < bits.length ? bits[idx++] : 0;
        }
      }
    }
    upward = !upward;
  }
}

function mascaraBit(mask: number, r: number, c: number): boolean {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return false;
  }
}

function aplicarFormatInfo(size: number, modules: number[][], mask: number): void {
  // ECC M = 0b00
  const data = (0b00 << 3) | mask;
  let rem = data;
  for (let i = 0; i < 10; i++) {
    rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  }
  const bits = ((data << 10) | rem) ^ 0x5412;

  for (let i = 0; i <= 5; i++) modules[8][i] = (bits >>> i) & 1;
  modules[8][7] = (bits >>> 6) & 1;
  modules[8][8] = (bits >>> 7) & 1;
  modules[7][8] = (bits >>> 8) & 1;
  for (let i = 9; i < 15; i++) modules[14 - i][8] = (bits >>> i) & 1;

  for (let i = 0; i < 8; i++) modules[8][size - 1 - i] = (bits >>> i) & 1;
  for (let i = 8; i < 15; i++) modules[size - 15 + i][8] = (bits >>> i) & 1;
}

function calcularPenalidade(size: number, m: number[][]): number {
  let score = 0;

  // Regra 1: sequências consecutivas >= 5
  const contarLinha = (get: (i: number) => number) => {
    let prev = -1;
    let run = 0;
    for (let i = 0; i < size; i++) {
      const val = get(i);
      if (val === prev) {
        run++;
      } else {
        if (run >= 5) score += 3 + (run - 5);
        prev = val;
        run = 1;
      }
    }
    if (run >= 5) score += 3 + (run - 5);
  };

  for (let r = 0; r < size; r++) contarLinha((c) => m[r][c]);
  for (let c = 0; c < size; c++) contarLinha((r) => m[r][c]);

  // Regra 2: blocos 2x2 da mesma cor
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = m[r][c];
      if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) {
        score += 3;
      }
    }
  }

  // Regra 3: padrão 1011101 com 4 brancos antes ou depois
  const checarPadrao = (seq: number[]) => {
    for (let i = 0; i <= size - 11; i++) {
      const a =
        seq[i] === 1 && seq[i + 1] === 0 && seq[i + 2] === 1 && seq[i + 3] === 1 &&
        seq[i + 4] === 1 && seq[i + 5] === 0 && seq[i + 6] === 1 &&
        seq[i + 7] === 0 && seq[i + 8] === 0 && seq[i + 9] === 0 && seq[i + 10] === 0;
      const b =
        seq[i] === 0 && seq[i + 1] === 0 && seq[i + 2] === 0 && seq[i + 3] === 0 &&
        seq[i + 4] === 1 && seq[i + 5] === 0 && seq[i + 6] === 1 && seq[i + 7] === 1 &&
        seq[i + 8] === 1 && seq[i + 9] === 0 && seq[i + 10] === 1;
      if (a || b) score += 40;
    }
  };
  for (let r = 0; r < size; r++) checarPadrao(m[r]);
  for (let c = 0; c < size; c++) {
    const col: number[] = [];
    for (let r = 0; r < size; r++) col.push(m[r][c]);
    checarPadrao(col);
  }

  // Regra 4: proporção de módulos escuros vs 50%
  let dark = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (m[r][c] === 1) dark++;
    }
  }
  const pct = (dark * 100) / (size * size);
  const k = Math.floor(Math.abs(pct - 50) / 5);
  score += k * 10;

  return score;
}

export interface QrMatrix {
  size: number;
  modules: number[][];
}

export function gerarQrCode(texto: string): QrMatrix {
  const bytes = new TextEncoder().encode(texto);
  const versao = escolherVersao(bytes.length);
  const cfg = VERSOES_M[versao];
  const codewords = codificarDados(bytes, versao, cfg);
  const { size, modules: baseModules, isFunction } = criarMatrizBase(versao, cfg.alinhamento);

  colocarCodewords(size, baseModules, isFunction, codewords);

  let melhorMascara = 0;
  let menorPenalidade = Number.POSITIVE_INFINITY;
  let melhorMatriz = baseModules;

  for (let mask = 0; mask < 8; mask++) {
    const cand = baseModules.map((row, r) =>
      row.map((val, c) => (!isFunction[r][c] && mascaraBit(mask, r, c) ? val ^ 1 : val)),
    );
    aplicarFormatInfo(size, cand, mask);
    const pen = calcularPenalidade(size, cand);
    if (pen < menorPenalidade) {
      menorPenalidade = pen;
      melhorMascara = mask;
      melhorMatriz = cand;
    }
  }

  // Garantir aplicação final limpa na matriz escolhida
  aplicarFormatInfo(size, melhorMatriz, melhorMascara);
  return { size, modules: melhorMatriz };
}
