// Wrapper for blob storage functionality
// Since stickerIds are stored as Text (URLs) in the backend,
// we can use them directly or convert bytes to blob URLs

export class ExternalBlob {
  private url: string;
  private bytes?: Uint8Array;
  private progressCallback?: (percentage: number) => void;

  private constructor(url?: string, bytes?: Uint8Array) {
    this.url = url || '';
    this.bytes = bytes;
  }

  static fromURL(url: string): ExternalBlob {
    return new ExternalBlob(url);
  }

  static fromBytes(bytes: Uint8Array): ExternalBlob {
    return new ExternalBlob(undefined, bytes);
  }

  withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob {
    this.progressCallback = onProgress;
    return this;
  }

  getDirectURL(): string {
    if (this.url) {
      return this.url;
    }
    if (this.bytes) {
      // Convert bytes to blob URL - create a new Uint8Array to ensure proper ArrayBuffer type
      const properBytes = new Uint8Array(this.bytes);
      const blob = new Blob([properBytes], { type: 'image/png' });
      return URL.createObjectURL(blob);
    }
    return '';
  }

  async getBytes(): Promise<Uint8Array> {
    if (this.bytes) {
      return this.bytes;
    }
    // If we have a URL, fetch the bytes
    if (this.url) {
      const response = await fetch(this.url);
      const arrayBuffer = await response.arrayBuffer();
      return new Uint8Array(arrayBuffer);
    }
    return new Uint8Array();
  }
}
