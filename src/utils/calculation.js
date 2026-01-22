export const calculateResult = (answers) => {
  const scores = {
    A: 0,
    B: 0,
    O: 0
  };

  answers.forEach((answer, index) => {
    if (answer) {
      const questionScores = answer.score;
      scores.A += questionScores.A || 0;
      scores.B += questionScores.B || 0;
      scores.O += questionScores.O || 0;
    }
  });

  let maxScore = 0;
  let resultType = 'A';

  for (const type in scores) {
    if (scores[type] > maxScore) {
      maxScore = scores[type];
      resultType = type;
    }
  }

  return {
    scores,
    resultType
  };
};
