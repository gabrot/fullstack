interface ExerciseResult {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (dailyHours: number[], target: number): ExerciseResult => {
  const periodLength = dailyHours.length;
  const trainingDays = dailyHours.filter((h) => h > 0).length;
  const average = dailyHours.reduce((s, h) => s + h, 0) / periodLength;
  const success = average >= target;

  let rating: number;
  let ratingDescription: string;

  if (average >= target) {
    rating = 3;
    ratingDescription = 'great job';
  } else if (average >= target * 0.8) {
    rating = 2;
    ratingDescription = 'not too bad but could be better';
  } else {
    rating = 1;
    ratingDescription = 'bad';
  }

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

// CLI wrapper
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.log('Usage: npm run calculateExercises <target> <day1> <day2> ...');
  } else {
    const target = Number(args[0]);
    const daily = args.slice(1).map(Number);
    try {
      if (isNaN(target) || daily.some((v) => isNaN(v))) throw new Error('Provided values were not numbers!');
      console.log(calculateExercises(daily, target));
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.log('Error:', error.message);
      }
    }
  }
}
