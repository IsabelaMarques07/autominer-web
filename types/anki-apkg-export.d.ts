declare module 'anki-apkg-export' {
  interface Card {
    front: string;
    back: string;
  }

  interface PackageConfig {
    name: string;
    cards: Card[];
  }

  interface ApkgPackage {
    saveAs(fileName: string): Promise<void>;
  }

  export function createPackage(config: PackageConfig): ApkgPackage;
}
