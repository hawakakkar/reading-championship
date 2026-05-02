// First, I want tp make Competitors
const competitors = [
  {
    name: "Hawa",
    books: ["You Can't Do That", "IMy Second Life", "Long Night Moon"],
    totalPages: [300, 250, 400],
    pagesRead: [200, 220, 350],
  },
  {
    name: "Sarah",
    books: ["Meditations", "Side by Side"],
    totalPages: [600, 350],
    pagesRead: [550, 270],
  },
  {
    name: "Yusra",
    books: ["The Midnight Library", "The Giver of Stars", "Knight Owl"],
    totalPages: [150, 300, 200],
    pagesRead: [100, 150, 80],
  },
  {
    name: "Yazan",
    books: ["The Help", "Wolf Hall"],
    totalPages: [430, 240],
    pagesRead: [320, 170],
  },
];

// Here, I try to print introduction message for each competitor
competitors.forEach((competitor) => {
  console.log(`Introducing ${competitor.name}!`);
});

//So, I want to create the required functions
function calculateProgress(pagesRead, totalPages) {
  return (pagesRead / totalPages) * 100;
}

function calculateTotalPagesRead(pagesReadArray) {
  return pagesReadArray.reduce((acc, curr) => acc + curr, 0);
}

function calculateCompletionRate(pagesReadArray, totalPagesArray) {
  let totalCompletion = 0;
  for (let i = 0; i < pagesReadArray.length; i++) {
    totalCompletion += calculateProgress(pagesReadArray[i], totalPagesArray[i]);
  }
  return totalCompletion / pagesReadArray.length;
}

function awardPoints(totalPages, completionRate) {
  return totalPages + completionRate * 2;
}

// Now, I want to use loop through competitors
const scores = [];

competitors.forEach((competitor) => {
  const totalPagesRead = calculateTotalPagesRead(competitor.pagesRead);
  const averageCompletionRate = calculateCompletionRate(
    competitor.pagesRead,
    competitor.totalPages,
  );
  const finalScore = awardPoints(totalPagesRead, averageCompletionRate);

  scores.push(finalScore);

  // Then, I try to assign titles based on pages read
  let title;
  if (totalPagesRead >= 400) {
    title = "Reading Star";
  } else if (totalPagesRead >= 250) {
    title = "Dedicated Reader";
  } else {
    title = "Rising Reader";
  }
  console.log(
    `${competitor.name}, ${totalPagesRead} pages read, ${averageCompletionRate.toFixed(2)}% average completion, Final Score: ${finalScore} - Title: ${title}`,
  );
});

// Recently, I try to create leaderboard & winner
const highestScore = Math.max(...scores);
const winnerIndex = scores.indexOf(highestScore);
const winner = competitors[winnerIndex];

console.log(
  `🏆 Champion of the Reading Championship: ${winner.name} with ${highestScore} points!`,
);
