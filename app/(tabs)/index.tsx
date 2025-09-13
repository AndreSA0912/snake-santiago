import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const GRID_SIZE = 15;
const CELL_SIZE = 20;
const INITIAL_SNAKE = [{ x: 7, y: 7 }];
const INITIAL_DIRECTION = { x: 1, y: 0 };

export default function App() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState(randomFood());
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [snakeColor, setSnakeColor] = useState("green");

  // Movimiento automático
  useEffect(() => {
    const interval = setInterval(moveSnake, 200);
    return () => clearInterval(interval);
  }, [snake, direction]);

  // Función para mover la serpiente
  function moveSnake() {
    const head = { 
      x: snake[0].x + direction.x, 
      y: snake[0].y + direction.y 
    };

    // Game over si se sale del tablero
    if (
      head.x < 0 || head.x >= GRID_SIZE ||
      head.y < 0 || head.y >= GRID_SIZE
    ) {
      resetGame();
      return;
    }

    // Game over si choca consigo misma
    for (let part of snake) {
      if (part.x === head.x && part.y === head.y) {
        resetGame();
        return;
      }
    }

    const newSnake = [head, ...snake];

    // Comer comida
    if (head.x === food.x && head.y === food.y) {
      setScore(score + 1);
      setFood(randomFood());
      setSnakeColor(randomColor()); // cambia color al anotar
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }

  // Reiniciar juego
  function resetGame() {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(randomFood());
    setScore(0);
    setSnakeColor("green");
  }

  // Generar comida aleatoria
  function randomFood() {
    return {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  }

  // Generar color aleatorio
  function randomColor() {
    const colors = ["green", "blue", "red", "orange", "purple", "pink"];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  return (
    <View style={styles.container}>
      <Text style={styles.score}>Puntuación: {score}</Text>

      {/* Tablero */}
      <View
        style={{
          width: GRID_SIZE * CELL_SIZE,
          height: GRID_SIZE * CELL_SIZE,
          backgroundColor: "#eee",
          flexDirection: "row",
          flexWrap: "wrap",
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
          const x = index % GRID_SIZE;
          const y = Math.floor(index / GRID_SIZE);

          let backgroundColor = "#eee";

          // Comida
          if (food.x === x && food.y === y) {
            backgroundColor = "red";
          }

          // Serpiente
          snake.forEach((part) => {
            if (part.x === x && part.y === y) {
              backgroundColor = snakeColor;
            }
          });

          return (
            <View
              key={index}
              style={{
                width: CELL_SIZE,
                height: CELL_SIZE,
                backgroundColor,
                borderWidth: 0.5,
                borderColor: "#ddd",
              }}
            />
          );
        })}
      </View>

      {/* Controles */}
      <View style={styles.controls}>
        <TouchableOpacity onPress={() => setDirection({ x: 0, y: -1 })}>
          <Text style={styles.button}>⬆️</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity onPress={() => setDirection({ x: -1, y: 0 })}>
            <Text style={styles.button}>⬅️</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setDirection({ x: 1, y: 0 })}>
            <Text style={styles.button}>➡️</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => setDirection({ x: 0, y: 1 })}>
          <Text style={styles.button}>⬇️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  score: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  controls: {
    marginTop: 20,
    alignItems: "center",
  },
  button: {
    fontSize: 30,
    margin: 10,
  },
});

