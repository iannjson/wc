import fs from 'fs';
import path from 'path';

async function calculatePayouts() {
  const maxPayoutLimit = 10000000;
  const betUnit = 10;

  const rates = {
    'Canada-Qatar': 40,
    'Brazil-Scotland': 2.2,
    'Czechia-Mexico': 5.5,
    // 'Germany-Ecuador': 2.1,
    'Netherlands-Sweden': 4.5,
    'USD-Paraguay': 5,
    'France-Iraq': 17,
    'Uruguay-Spain': 5,
    'Iran-Belgium': 10,
    'England-Ghana': 4,
    // 'Portugal-Colombia': 1.68,
    'Argentina-Algeria': 2.75,
  };

  function getCombinations(array, size) {
    const result = [];

    function combine(start, _path) {
      if (_path.length === size) {
        result.push(_path);
        return;
      }
      for (let i = start; i < array.length; i += 1) {
        combine(i + 1, _path.concat(array[i]));
      }
    }

    combine(0, []);
    return result;
  }

  const matches = Object.keys(rates);
  const combinations = getCombinations(matches, 6);

  const potentialPayouts = combinations.map((combination) => {
    const combinationRates = combination.map((match) => ({ name: match, rate: rates[match] }));
    const combineOdds = combination.reduce((acc, match) => acc * rates[match], 1);
    const minUnitBetPayout = combineOdds * betUnit;
    const maxUnitBetAmount = Math.floor((maxPayoutLimit / combineOdds) / betUnit) * betUnit;
    const maxUnitBetPayout = maxUnitBetAmount * combineOdds;
    return { combination: combinationRates, combineOdds, minUnitBetPayout, maxUnitBetAmount, maxUnitBetPayout };
  });

  const out = {
    minUnitBet: {
      amount: potentialPayouts.reduce((acc) => acc + betUnit, 0),
      minPayout: potentialPayouts.sort((a, b) => a.minUnitBetPayout - b.minUnitBetPayout)[0].minUnitBetPayout,
      maxPayout: potentialPayouts.sort((a, b) => b.minUnitBetPayout - a.minUnitBetPayout)[0].minUnitBetPayout,
    },
    maxUnitBet: {
      amount: potentialPayouts.reduce((acc, obj) => acc + obj.maxUnitBetAmount, 0),
      minPayout: potentialPayouts.sort((a, b) => a.maxUnitBetPayout - b.maxUnitBetPayout)[0].maxUnitBetPayout,
      maxPayout: potentialPayouts.sort((a, b) => b.maxUnitBetPayout - a.maxUnitBetPayout)[0].maxUnitBetPayout,
    },
    potentialPayouts: potentialPayouts.sort((a, b) => b.combineOdds - a.combineOdds),
  };

  await fs.promises.writeFile(path.join(process.cwd(), 'src', 'payouts', '10c6.json'), JSON.stringify(out, null, 2));
}

calculatePayouts().catch((error) => {
  console.error(error); // eslint-disable-line no-console
});
