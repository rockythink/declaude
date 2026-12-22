import "server-only";

import { BONK_BASELINE, COUNTRY_BASELINE, countryLabel } from "./countries";
import { sql, sqlOne, withTx } from "./db";

export type BonkBoard = {
  total: number;
  regions: { region: string; code: string; taps: number }[];
};

export async function getBonkBoard(): Promise<BonkBoard> {
  const total = await sqlOne<{ taps: string | number }>(`select taps from bonk_totals where id = 1`);
  const rows = await sql<{ code: string; taps: string | number }>(`select code, taps from bonk_countries`);
  const realTotal = Number(total?.taps ?? 0);
  const realByCode = new Map(rows.map((row) => [row.code, Number(row.taps)]));
  const codes = new Set([...Object.keys(COUNTRY_BASELINE), ...realByCode.keys()]);
  const regions = [...codes]
    .map((code) => ({
      code,
      region: countryLabel(code),
      taps: (COUNTRY_BASELINE[code] ?? 0) + (realByCode.get(code) ?? 0),
    }))
    .filter((item) => item.taps > 0);

  const attributed = [...realByCode.values()].reduce((sum, taps) => sum + taps, 0);
  const leftover = realTotal - attributed;
  if (leftover > 0) {
    const other = regions.find((item) => item.code === "ZZ");
    if (other) other.taps += leftover;
    else regions.push({ code: "ZZ", region: countryLabel("ZZ"), taps: leftover });
  }

  regions.sort((a, b) => b.taps - a.taps || a.region.localeCompare(b.region, "zh"));
  return {
    total: BONK_BASELINE + realTotal,
    regions,
  };
}

export async function addBonks(count: number, country: string): Promise<BonkBoard> {
  await withTx(async (query) => {
    await query(`update bonk_totals set taps = taps + $1 where id = 1`, [count]);
    await query(
      `insert into bonk_countries (code, taps) values ($1, $2)
       on conflict (code) do update set taps = bonk_countries.taps + excluded.taps`,
      [country, count],
    );
  });
  return getBonkBoard();
}
