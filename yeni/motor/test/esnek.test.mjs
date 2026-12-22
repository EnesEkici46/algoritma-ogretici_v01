import test from "node:test";
import assert from "node:assert/strict";
import { tahminKarsilastir as k } from "../esnek.js";

test("soru yazısı ve ondalık farkı doğru cevabı yanlış yapmaz", () => {
  assert.notEqual(k("a b 12", "a=? h=? 12.000000"), "yanlis"); // ekran görüntüsündeki durum
  assert.equal(k("12", "a=? h=? 12.000000"), "tam");
  assert.equal(k("2,5", "2.500000"), "tam");
  assert.equal(k("2.67", "2.666667"), "tam");
});
test("boşluk, satır ve harf farkı sayılmaz", () => {
  assert.equal(k("1 2 3", "1\n2\n3\n"), "tam");
  assert.equal(k("Gecti", "Geçti\n"), "tam");
  assert.equal(k("***\n**", "***\n**\n"), "tam");
});
test("yanlış cevap yine yanlıştır", () => {
  assert.equal(k("13", "12.000000"), "yanlis");
  assert.equal(k("2.6", "2.666667"), "yanlis");
  assert.equal(k("7 cift", "7 tek"), "yanlis");
  assert.equal(k("1 2", "1 2 3"), "yanlis");
  assert.equal(k("12", "1 2"), "yanlis");
  assert.equal(k("1 23", "12 3"), "yanlis");
  assert.equal(k("", "5"), "yanlis");
  assert.equal(k("kaldin", "gectin"), "yanlis");
  assert.equal(k("**", "***"), "yanlis");
});
