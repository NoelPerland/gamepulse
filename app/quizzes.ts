export const quizzes = {
  duel: { title: "Which came first?", path: "/", intro: "Pick the game with the earlier Steam store release date." },
  frame: { title: "Frame Hunt", path: "/frame-hunt", intro: "One screenshot, three titles. Which game are you looking at?" },
  studio: { title: "Studio Call", path: "/studio-call", intro: "You know the game. Can you name the studio that made it?" },
};
export type Mode = keyof typeof quizzes;
