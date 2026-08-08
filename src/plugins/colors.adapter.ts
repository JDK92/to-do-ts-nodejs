import "colors";

interface ColorsInterface {
  success(text: string): string;
  danger(text: string): string;
  alert(text: string): string;
}

export class ColorsAdapter implements ColorsInterface {
  alert(text: string): string {
    return text.bgYellow.white;
  }

  danger(text: string): string {
    return text.red;
  }

  success(text: string): string {
    return text.green;
  }
}
