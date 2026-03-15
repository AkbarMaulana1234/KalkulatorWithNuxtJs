<template>
  <div class="app-wrapper">
    <div class="calculator-container">
      <div class="display">
        <input
          class="screen-output"
          type="text"
          readonly
          v-model="NumOutput"
          placeholder="Hasil"
        />
        <input
          class="screen-input"
          type="text"
          placeholder="0"
          v-model="NumInput"
          readonly
        />
      </div>

      <div class="buttons-grid">
        <button @click="addNumber(1)">1</button>
        <button @click="addNumber(2)">2</button>
        <button @click="addNumber(3)">3</button>
        <button class="btn-operator" @click="addNumber('+')">+</button>

        <button @click="addNumber(4)">4</button>
        <button @click="addNumber(5)">5</button>
        <button @click="addNumber(6)">6</button>
        <button class="btn-operator" @click="addNumber('-')">-</button>

        <button @click="addNumber(7)">7</button>
        <button @click="addNumber(8)">8</button>
        <button @click="addNumber(9)">9</button>
        <button class="btn-operator" @click="addNumber('*')">*</button>

        <button @click="addNumber('.')">.</button>
        <button @click="addNumber(0)">0</button>
        <button class="btn-delete" @click="hapus()">Del</button>
        <button class="btn-operator" @click="addNumber('/')">/</button>

        <button class="btn-delete" @click="clearAll()">C</button>
        <button class="btn-equal" @click="calk()">=</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from "vue";

  const NumInput = ref("");
  const NumOutput = ref("");
  const angkaCal = ref<(string | number)[]>([]);

  const operators = ["+", "-", "*", "/"];

  function addNumber(num: string | number) {
    const lastItem = angkaCal.value[angkaCal.value.length - 1];
    const numStr = String(num);

    if (operators.includes(numStr) && operators.includes(String(lastItem))) {
      return;
    }

    if (numStr === "." && String(lastItem) === ".") {
      return;
    }
    if (
      angkaCal.value.length === 0 &&
      operators.includes(numStr) &&
      numStr !== "-"
    ) {
      return;
    }

    NumInput.value += num;
    angkaCal.value.push(num);
  }

  function hapus() {
    NumInput.value = NumInput.value.slice(0, -1);
    angkaCal.value.pop();
  }

  function clearAll() {
    NumInput.value = "";
    NumOutput.value = "";
    angkaCal.value = [];
  }

  function calk() {
    const cal = new calkulator(angkaCal.value);
    const hasil = cal.operasi();
    console.log(hasil);
    NumOutput.value = hasil.toString();
  }
</script>

<style scoped>
  /* ===== RESET & GLOBAL FUTURISTIC SETUP ===== */
  .app-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    background: radial-gradient(circle at 20% 30%, #0b0d1e, #010101);
    font-family: "Orbitron", "Segoe UI", monospace;
    position: relative;
    overflow: hidden;
  }

  /* Efek grid futuristik di latar belakang */
  .app-wrapper::before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    background-image:
      linear-gradient(rgba(0, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
    z-index: 0;
  }

  h1 {
    color: #00ffff;
    text-shadow:
      0 0 10px #00ffff,
      0 0 20px #00ffff,
      0 0 40px #00bfff;
    font-size: 2.8rem;
    letter-spacing: 6px;
    margin-bottom: 20px;
    font-weight: 400;
    text-transform: uppercase;
    animation: flicker 3s infinite;
    z-index: 1;
  }

  @keyframes flicker {
    0%,
    19%,
    21%,
    23%,
    25%,
    54%,
    56%,
    100% {
      opacity: 1;
    }
    20%,
    24%,
    55% {
      opacity: 0.4;
    }
  }

  /* ===== KALKULATOR UTAMA ===== */
  .calculator-container {
    width: 360px;
    background: rgba(10, 20, 30, 0.7);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 2px solid rgba(0, 255, 255, 0.3);
    border-radius: 30px;
    padding: 25px;
    box-shadow:
      0 0 30px rgba(0, 255, 255, 0.3),
      inset 0 0 20px rgba(0, 255, 255, 0.2);
    position: relative;
    z-index: 2;
  }

  /* Garis pinggir berjalan (efek Tron) */
  .calculator-container::after {
    content: "";
    position: absolute;
    top: -5px;
    left: -5px;
    right: -5px;
    bottom: -5px;
    border: 2px solid transparent;
    border-radius: 35px;
    background: linear-gradient(45deg, #00ffff, #ff00ff, #00ffff) border-box;
    -webkit-mask:
      linear-gradient(#fff 0 0) padding-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: destination-out;
    mask-composite: exclude;
    opacity: 0.5;
    animation: borderRotate 6s linear infinite;
    pointer-events: none;
  }

  @keyframes borderRotate {
    0% {
      filter: hue-rotate(0deg);
    }
    100% {
      filter: hue-rotate(360deg);
    }
  }

  /* ===== LAYAR HOLOGRAM ===== */
  .display {
    background: rgba(0, 0, 0, 0.7);
    border: 1px solid #00ffff;
    border-radius: 20px;
    padding: 20px;
    margin-bottom: 30px;
    box-shadow:
      inset 0 0 20px rgba(0, 255, 255, 0.3),
      0 0 30px rgba(0, 255, 255, 0.2);
    position: relative;
    overflow: hidden;
  }

  /* Efek scan line di layar */
  .display::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: repeating-linear-gradient(
      0deg,
      rgba(0, 255, 255, 0.03) 0px,
      rgba(0, 0, 0, 0.5) 2px,
      transparent 3px
    );
    pointer-events: none;
  }

  .display input {
    background: transparent;
    border: none;
    width: 100%;
    text-align: right;
    outline: none;
    font-family: "Orbitron", monospace;
    color: #00ffff;
    text-shadow: 0 0 5px #00ffff;
  }

  .screen-output {
    font-size: 1.3rem;
    letter-spacing: 2px;
    opacity: 0.8;
    margin-bottom: 8px;
  }

  .screen-input {
    font-size: 2.6rem;
    font-weight: bold;
    color: #ffffff;
    text-shadow:
      0 0 10px cyan,
      0 0 20px blue;
  }

  /* ===== GRID TOMBOL ===== */
  .buttons-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
  }

  /* ===== TOMBOL DASAR (HOLOGRAM) ===== */
  button {
    background: rgba(20, 30, 50, 0.6);
    backdrop-filter: blur(5px);
    border: 1px solid rgba(0, 255, 255, 0.3);
    border-radius: 15px;
    padding: 18px 0;
    color: #b0f0ff;
    font-size: 1.6rem;
    font-weight: 600;
    font-family: "Orbitron", monospace;
    cursor: pointer;
    box-shadow: 0 0 15px rgba(0, 255, 255, 0.2);
    transition: all 0.15s ease;
    position: relative;
    overflow: hidden;
  }

  /* Efek kilatan cahaya saat hover */
  button:hover {
    background: rgba(0, 255, 255, 0.15);
    border-color: #00ffff;
    box-shadow:
      0 0 25px #00ffff,
      inset 0 0 10px #00ffff;
    color: #ffffff;
    transform: translateY(-2px);
  }

  button:active {
    transform: scale(0.92);
    box-shadow: 0 0 40px #00ffff;
  }

  /* Kilatan menyapu (efek hologram) */
  button::after {
    content: "";
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      to bottom right,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.1) 50%,
      rgba(255, 255, 255, 0) 100%
    );
    transform: rotate(30deg);
    transition: transform 0.6s;
    pointer-events: none;
  }

  button:hover::after {
    transform: rotate(30deg) translate(20%, 20%);
  }

  /* ===== TOMBOL OPERATOR ===== */
  .btn-operator {
    background: rgba(255, 0, 255, 0.2);
    border-color: #ff00ff;
    color: #ffaaff;
    box-shadow: 0 0 15px #ff00ff;
  }

  .btn-operator:hover {
    background: rgba(255, 0, 255, 0.4);
    border-color: #ff88ff;
    box-shadow:
      0 0 30px #ff00ff,
      inset 0 0 15px #ff00ff;
    color: white;
  }

  /* ===== TOMBOL DELETE ===== */
  .btn-delete {
    background: rgba(255, 70, 70, 0.2);
    border-color: #ff4444;
    color: #ffaaaa;
    box-shadow: 0 0 15px #ff4444;
  }

  .btn-delete:hover {
    background: rgba(255, 70, 70, 0.4);
    border-color: #ff8888;
    box-shadow:
      0 0 30px #ff4444,
      inset 0 0 15px #ff4444;
    color: white;
  }

  /* ===== TOMBOL SAMA DENGAN (EKSTRA FUTURISTIK) ===== */
  .btn-equal {
    background: rgba(0, 255, 255, 0.25);
    border-color: #00ffff;
    color: #e0ffff;
    grid-column: span 3;
    margin-top: 5px;
    font-size: 2rem;
    text-transform: uppercase;
    letter-spacing: 4px;
    box-shadow:
      0 0 30px #00ffff,
      inset 0 0 20px #00ffff;
    animation: pulseGlow 2s infinite alternate;
  }

  @keyframes pulseGlow {
    0% {
      box-shadow:
        0 0 20px #00ffff,
        inset 0 0 10px #00ffff;
    }
    100% {
      box-shadow:
        0 0 50px #00ffff,
        inset 0 0 30px #00ffff;
    }
  }

  .btn-equal:hover {
    background: rgba(0, 255, 255, 0.45);
    border-color: #ffffff;
    color: #000;
    text-shadow: 0 0 10px #000;
    box-shadow:
      0 0 80px cyan,
      inset 0 0 40px white;
    transform: scale(1.02);
  }

  /* ===== EFEK PARTIKEL KECIL (OPSIONAL) ===== */
  .app-wrapper::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image:
      radial-gradient(
        circle at 30% 40%,
        rgba(255, 255, 255, 0.02) 2px,
        transparent 2px
      ),
      radial-gradient(
        circle at 70% 80%,
        rgba(0, 255, 255, 0.02) 1px,
        transparent 2px
      );
    background-size:
      100px 100px,
      150px 150px;
    pointer-events: none;
    z-index: 0;
  }
</style>
