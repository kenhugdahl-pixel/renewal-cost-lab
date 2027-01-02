'use strict'

function evaluate([demand, term, migration]) {
  const users = [133, 124, 116, 151][demand];
  const seats = Math.max(120, Math.ceil(users / 10) * 10);
  const months = [12, 24, 36][term];
  const fee = [3600, 1200, 5040, 6000][migration];
  const renew = seats * 18 * months;
  const breakEvenFee = renew - 2100 * months;
  const change = 2100 * months + fee;
  const delta = renew - change;
  const money = n => '$' + n.toLocaleString('en-US');
  const over = users > 150;
  const payoff = Math.ceil(fee / (seats * 18 - 2100));
  return {
    status: over ? 'New quote needed' : delta > 0 ? 'Switch costs less' : delta < 0 ? 'Renewal costs less' : 'Equal cost',
    tone: over ? 'stop' : delta === 0 ? 'warn' : 'ok',
    detail: over ? 'The flat offer falls short by ' + (users - 150) + ' seat. Its published terms cannot cover demand.' : (delta === 0 ? 'The two offers cost the same.' : (delta > 0 ? 'Switching' : 'Renewing') + ' saves ' + money(Math.abs(delta)) + ' over ' + months + ' months.') + ' Monthly savings from switching cover the migration fee in month ' + payoff + '.',
    metrics: [
      ['Billed seats', String(seats)],
      ['Renewal', money(renew)],
      ['Switch', over ? 'Unquoted' : money(change)],
      ['Break-even fee', over ? 'Unquoted' : money(breakEvenFee)]
    ],
    next: over ? 'Request a price for the full headcount before comparing offers.' : delta > 0 ? 'Check service coverage and implementation risk before switching.' : delta < 0 ? 'Ask for a migration fee below ' + money(breakEvenFee) + ' to make switching cheaper.' : 'Compare service commitments and support coverage to break the tie.'
  };
}

if (typeof module !== 'undefined') module.exports = evaluate
