// K-OMFOME em C# — tempo = distancia / velocidade
using System;
class Program {
  static double tempoEntrega(double a, double b) => a + b;
  static void Main() => Console.WriteLine($"K-OMFOME: {tempoEntrega(2, 3)}");
}
