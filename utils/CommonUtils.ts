export class CommonUtils {

  static getRandomEmail() {
    return `user${Date.now()}@gmail.com`;
  }

  static getRandomMobile() {
    return `9${Math.floor(Math.random() * 1000000000)}`;
  }
}