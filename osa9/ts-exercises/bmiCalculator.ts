export const calculateBmi = (heightCm: number, weightKg: number): string => {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal range';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

// CLI wrapper
if (require.main === module) {
  const args = process.argv;
  if (args.length < 4) {
    console.log('Usage: npm run calculateBmi <heightCm> <weightKg>');
  } else {
    const height = Number(args[2]);
    const weight = Number(args[3]);
    try {
      if (isNaN(height) || isNaN(weight)) throw new Error('Provided values were not numbers!');
      console.log(calculateBmi(height, weight));
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.log('Error:', error.message);
      }
    }
  }
}
