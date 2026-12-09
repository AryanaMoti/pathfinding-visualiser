# Pathfinding Visualiser

An interactive web app that shows how pathfinding algorithms explore a grid and find the shortest route, step by step.

**[Try it live](https://aryanamoti.github.io/pathfinding-visualiser/)**

![Screenshot](screenshot.png)

## Features

- Three algorithms: **BFS**, **Dijkstra** and **A\***
- Click the grid to draw and remove walls
- Animated search (light blue) and final shortest path (yellow)
- Clear Path (keeps your walls) and Clear Walls buttons
- Runs in the browser with no installs

## How to use

1. Click cells on the grid to draw walls between the green start and the red end
2. Pick an algorithm from the dropdown
3. Press **Run** and watch it search
4. Use **Clear Path** to try another algorithm on the same maze

## The algorithms

| Algorithm | How it works | Shortest path? |
|-----------|--------------|----------------|
| BFS | Explores outwards one step at a time using a queue | Yes (equal step costs) |
| Dijkstra | Always expands the cell with the lowest cost from the start | Yes |
| A* | Like Dijkstra, but uses a heuristic (Manhattan distance) to head towards the end | Yes |

A* scores each cell with `f = g + h`, where `g` is the steps taken so far and `h` is the estimated distance left. Dijkstra is the same idea with `h = 0`, which is why it explores more cells.

## Built with

- HTML5 Canvas
- CSS
- JavaScript

## Run it locally

Download or clone the repo and open `index.html` in your browser.

## What I learned

- How BFS, Dijkstra and A* work and how they relate to each other
- Using parent pointers to reconstruct the shortest path
- Animating algorithms with `async` / `await`
- Deploying a static site with GitHub Pages

## Ideas for the future

- Sorting algorithm visualiser
- Draggable start and end points
- Speed slider
- Weighted cells

## Author

Made by Aryana Moti.
