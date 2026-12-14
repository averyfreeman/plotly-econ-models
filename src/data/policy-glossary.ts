import type { PolicyInput, PolicyOverrides } from "./policy-model";

interface PolicyDefinition {
  title: string;
  description: string;
  range: string;
  effect: string;
  paired?: { label: string; inputs: PolicyOverrides };
}

export const policyGlossary: Record<PolicyInput, PolicyDefinition> = {
  irs_high_end_audit_capture: {
    title: "Collect unpaid taxes through high-end audits",
    description: "We increase enforcement of existing tax laws for high-income filers and complex businesses.",
    range: "0 to 250 billion dollars per year",
    effect: "At the maximum, tax_rev rises by 125 billion dollars in 2026 and 250 billion dollars per year from 2027. The extra revenue directly reduces primary_deficit by the same amount.",
  },
  repeal_stepped_up_basis: {
    title: "Remove the reset in the taxable cost of inherited assets",
    description: "We end the rule that can reset an inherited asset’s tax basis to its value at death. This change preserves more of the asset’s earlier gains in the tax base.",
    range: "0 to 85 billion dollars per year",
    effect: "At the maximum, tax_rev rises by 42.5 billion dollars in 2026 and 85 billion dollars per year from 2027. The extra revenue directly reduces primary_deficit by the same amount.",
  },
  curb_grat_dynasty_trusts: {
    title: "Limit estate planning trusts that shelter wealth transfers",
    description: "We limit grantor retained annuity trusts and long-lived family trusts that reduce taxes on wealth passed to heirs.",
    range: "0 to 60 billion dollars per year",
    effect: "At the maximum, tax_rev rises by 30 billion dollars in 2026 and 60 billion dollars per year from 2027. The extra revenue directly reduces primary_deficit by the same amount.",
  },
  wealth_or_unrealized_gains_tax: {
    title: "Tax large fortunes or gains on assets their owners still hold",
    description: "We raise federal revenue through either a tax on large fortunes or a tax on gains before the owner sells the asset. The model uses one input for these alternatives.",
    range: "0 to 240 billion dollars per year",
    effect: "At the maximum, tax_rev rises by 120 billion dollars in 2026 and 240 billion dollars per year from 2027. The model subtracts 0.15 percentage points from supply_tfp_boost each year, which lowers g_real.",
  },
  selective_post_2001_tax_revert: {
    title: "Restore selected tax rules from before 2001",
    description: "We revisit selected rules for higher incomes, investment income, corporations, and large estates. We preserve the tax treatment of the lower 60% of households by income in the model.",
    range: "0 to 550 billion dollars per year",
    effect: "At the maximum, tax_rev rises by 275 billion dollars in 2026 and 550 billion dollars per year from 2027. The direct change to bottom60_relief is 0 dollars.",
  },
  blanket_post_2001_tax_revert: {
    title: "Restore earlier tax rules across the income scale",
    description: "We model a broader return to pre-cut tax rules that also raises taxes for households lower on the income scale.",
    range: "0 to 700 billion dollars per year",
    effect: "At the maximum, tax_rev rises by 350 billion dollars in 2026 and 700 billion dollars per year from 2027. bottom60_relief falls by 150 billion dollars each year starting in 2026, which reduces demand_multiplier_boost and g_real.",
  },
  repeal_input_tariffs_pct: {
    title: "Repeal tariffs on production inputs",
    description: "We remove import taxes on materials and parts that businesses use to make goods.",
    range: "0% to 100% of modeled repeal",
    effect: "Full repeal raises tariff_static_loss by 140 billion dollars per year. It reduces pi_shock by 0.25 percentage points and raises supply_tfp_boost by 0.45 percentage points each year.",
  },
  repeal_noncompeting_tariffs_pct: {
    title: "Repeal tariffs on imports with few domestic substitutes",
    description: "We remove import taxes on goods that buyers cannot readily replace with domestic products.",
    range: "0% to 100% of modeled repeal",
    effect: "Full repeal raises tariff_static_loss and bottom60_relief by 90 billion dollars per year each. It reduces pi_shock by 0.20 percentage points each year.",
  },
  high_skill_immigration_boost: {
    title: "Expand immigration for workers with specialized skills",
    description: "We admit more workers with specialized skills to expand productive capacity.",
    range: "0% to 100% of the modeled expansion",
    effect: "At full scale, supply_tfp_boost rises by 0.35 percentage points per year after the three-year phase-in. The model does not assign a separate headcount to this input.",
  },
  federal_basic_rd_grants: {
    title: "Fund basic research",
    description: "We fund early research that builds knowledge and supports future inventions.",
    range: "0 to 100 billion dollars per year",
    effect: "At the maximum, program_outlays rise by 100 billion dollars each year. supply_tfp_boost rises by 0.20 percentage points per year after the three-year phase-in.",
  },
  concentration_trigger_n: {
    title: "Set a concentration threshold for public entry in meatpacking",
    description: "We use the number of firms as a trigger for introducing a public competitor. The model assigns fixed savings to each threshold.",
    range: "Off, or a threshold of 3, 4, or 5 firms",
    effect: "The threshold sets n_savings to 0, 11.2, 15.8, or 20.1 billion dollars per year, respectively. The full amount feeds bottom60_relief immediately. It reduces pi_shock by 0.30 percentage points times those savings divided by 156.3 billion dollars.",
  },
  public_option_utilities_pct: {
    title: "Offer a public utility option",
    description: "We give households a public option for utility service to put pressure on bills.",
    range: "0% to 100% of the modeled rollout",
    effect: "At full scale, utility_savings and bottom60_relief rise by 35 billion dollars per year after the three-year phase-in. pi_shock falls by 0.30 percentage points times the savings divided by 156.3 billion dollars.",
  },
  fednow_retail_mandate_pct: {
    title: "Require retail access to FedNow payments",
    description: "We expand retail use of the Federal Reserve’s instant payment system to reduce payment fees.",
    range: "0% to 100% of the modeled rollout",
    effect: "At full scale, fednow_savings and bottom60_relief rise by 101.2 billion dollars per year after the three-year phase-in. pi_shock falls by 0.30 percentage points times the savings divided by 156.3 billion dollars.",
  },
  federal_starter_home_capex: {
    title: "Invest federal funds in starter homes",
    description: "We fund construction of starter homes and treat part of the investment as recoverable.",
    range: "0 to 250 billion dollars per year in investment",
    effect: "At the maximum, program_outlays rise by 87.5 billion dollars per year. After three years, pi_shock rises by 0.40 percentage points with zoning reform off. With full zoning reform, pi_shock falls by 0.60 percentage points and bottom60_relief rises by 180 billion dollars per year.",
    paired: { label: "Pair full home investment with full zoning reform", inputs: { federal_zoning_preemption: 1 } },
  },
  federal_zoning_preemption: {
    title: "Remove zoning barriers to federally backed starter homes",
    description: "We override restrictions that limit the supply of homes built through the federal program.",
    range: "0% to 100% of the modeled zoning change",
    effect: "At full scale with maximum housing investment, bottom60_relief rises by 180 billion dollars per year after three years. Relative to that housing investment with zoning reform off, pi_shock falls by 1 percentage point. The housing terms are zero when federal home investment is off.",
    paired: { label: "Add full zoning reform to maximum home investment", inputs: { federal_starter_home_capex: 250 } },
  },
  open_market_buyback_ban: {
    title: "Ban open-market stock buybacks",
    description: "We restrict companies from buying their own shares on the open market. The model reallocates the money to dividends, new investment, and retained cash.",
    range: "0% to 100% of the modeled ban",
    effect: "At full scale, the model reallocates 900 billion dollars per year. With the retained-profit tax off, buyback_div_tax rises by 69.3 billion dollars per year and supply_tfp_boost rises by about 0.118 percentage points after three years. With both inputs at their maximum, those effects rise to 113.85 billion dollars and 0.25 percentage points.",
    paired: { label: "Pair the full buyback ban with the maximum retained-profit tax", inputs: { undistributed_profits_tax_rate: 0.35 } },
  },
  undistributed_profits_tax_rate: {
    title: "Tax corporate profits that companies keep",
    description: "We use a tax on retained profits to encourage businesses to invest or pay dividends. The model uses this rate to change how companies respond to a buyback ban.",
    range: "0% to 35%",
    effect: "At 35%, hoard_share falls from 45% to 0%, div_share rises from 35% to 57.5%, and capex_share rises from 20% to 42.5%. With a full buyback ban, buyback_div_tax rises from 69.3 to 113.85 billion dollars per year and the fully phased supply_tfp_boost rises from about 0.118 to 0.25 percentage points. With the ban off, the allocation changes have no effect on the reported economic outcomes.",
    paired: { label: "Add the maximum retained-profit tax to a full buyback ban", inputs: { open_market_buyback_ban: 1 } },
  },
  k12_and_free_college_outlay: {
    title: "Fund school equalization and tuition-free college",
    description: "We expand funding for primary and secondary schools and cover tuition in the college program.",
    range: "0 to 225 billion dollars per year",
    effect: "At the maximum, program_outlays rise by 225 billion dollars each year. After three years, bottom60_relief rises by 100 billion dollars per year and supply_tfp_boost rises by 0.25 percentage points.",
  },
  luxury_ed_and_top2_tax_offset: {
    title: "Raise revenue to offset education spending",
    description: "We fund the education proposal through taxes on high-end private education and the highest-income households.",
    range: "0 to 260 billion dollars per year",
    effect: "At the maximum, tax_rev rises by 130 billion dollars in 2026 and 260 billion dollars per year from 2027. The extra revenue directly reduces primary_deficit by the same amount.",
  },
};
