function normalisasi(arr: any[]): any[] {
  let hasil: any[] = [];
  let angka: string = "";

  arr.forEach((e) => {
    if (typeof e === "number" || e === ".") {
      angka += String(e);
    } else {
      if (angka !== "") {
        let normal: number = parseFloat(angka);
        hasil.push(normal);
        angka = "";
      }
      hasil.push(e);
    }
  });
  if (angka !== "") {
    hasil.push(parseFloat(angka));
  }

  return hasil;
}

export default class calkulator {
  constructor(arr: []) {
    this.arr = arr;
  }
  arr: [] = [];
  operasi() {
    let calc = normalisasi(this.arr);
    const stack: number[] = [];
    const operasi: string[] = [];
    for (let i = 0; i < calc.length; i++) {
      let e = calc[i];
      if (typeof e == "number") {
        stack.push(e);
      } else if (e == "+" || e == "-") {
        if (e == "-") {
          let a: number = calc[i + 1];
          stack.push(a * -1);
          i = i + 1;
        }
      } else if (e == "*" || e == "/") {
        let a: number = stack.pop();
        let b: number = calc[i + 1];
        let hasil: number;
        if (e == "*") {
          hasil = a * b;
          stack.push(hasil);
        } else if (e == "/") {
          hasil = a / b;
          stack.push(hasil);
        }
        i = i + 1;
      }
    }
    return stack.reduce((a, b) => a + b, 0);
  }
}
