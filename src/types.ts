import { RustbinConfig } from '@trezoaplex-foundation/rustbin';
import type { Idl } from '@trezoaplex-foundation/kinobi';

export { RustbinConfig };

export type BaseGeneratorOptions = {
  programName: string;
  idlName?: string;
  idlDir: string;
  binaryInstallDir: string;
  binaryExtraArgs?: string[];
  programDir: string;
  idlHook?: (idl: Idl) => Idl;
  rustbin?: RustbinConfig;
  removeExistingIdl?: boolean;
};

export type AnchorGeneratorOptions = BaseGeneratorOptions & {
  generator: 'trezoa';
  programId: string;
};

export type ShankGeneratorOptions = BaseGeneratorOptions & {
  generator: 'shank';
  programId?: string;
};

export type GeneratorOptions = AnchorGeneratorOptions | ShankGeneratorOptions;
