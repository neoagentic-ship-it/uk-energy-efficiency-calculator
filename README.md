# 🏠 UK Home Energy Efficiency Calculator

A simple calculator to estimate energy savings from common home improvements in the UK. Uses real government data and 2026 energy prices.

## Features

- **Insulation savings calculator** — estimate annual savings from cavity wall, loft, solid wall insulation
- **Heat pump vs gas boiler comparison** — running cost comparison with current energy prices
- **Solar panel ROI calculator** — payback period based on location and roof orientation
- **Grant eligibility checker** — which government schemes you might qualify for

## UK Energy Grants (2026)

This tool references the following active UK government energy schemes:

| Scheme | What You Get | Who Qualifies |
|--------|-------------|---------------|
| [ECO4](https://greatbritishenergy.com/eco4-scheme/) | Up to £15,000 in free improvements | Benefits recipients with EPC D-G homes |
| [GBIS](https://greatbritishenergy.com/gbis/) | Free cavity wall & loft insulation | Council tax bands A-D (no benefits needed) |
| [Boiler Upgrade Scheme](https://greatbritishenergy.com/boiler-upgrade-scheme/) | £7,500 towards a heat pump | Any homeowner in England/Wales |
| [Solar Incentives](https://greatbritishenergy.com/solar-panel-grants/) | 0% VAT + Smart Export Guarantee | Any homeowner |

> **Quick eligibility check:** Use the [Great British Energy Eligibility Checker](https://greatbritishenergy.com/eligibility-checker/) to see which grants you qualify for in 60 seconds.

## Savings Estimates

Based on Energy Saving Trust data and Ofgem price cap Q1 2026:

### Insulation
| Measure | Typical Annual Saving | Available Free? |
|---------|----------------------|-----------------|
| Cavity wall insulation | £200–£400 | ✅ Via [GBIS](https://greatbritishenergy.com/gbis/) or [ECO4](https://greatbritishenergy.com/eco4-scheme/) |
| Loft insulation (0→270mm) | £150–£350 | ✅ Via [GBIS](https://greatbritishenergy.com/gbis/) or [ECO4](https://greatbritishenergy.com/eco4-scheme/) |
| Solid wall insulation | £300–£600 | ✅ Via [ECO4](https://greatbritishenergy.com/eco4-scheme/) only |
| Floor insulation | £50–£120 | ✅ Via [ECO4](https://greatbritishenergy.com/eco4-scheme/) only |

### Heating
| Measure | Typical Annual Saving | Grant Available? |
|---------|----------------------|------------------|
| Air source heat pump | £300–£900 vs old gas boiler | ✅ [£7,500 BUS voucher](https://greatbritishenergy.com/boiler-upgrade-scheme/) |
| New A-rated gas boiler | £200–£400 vs old boiler | ✅ Free via [ECO4](https://greatbritishenergy.com/eco4-scheme/) (if eligible) |

### Solar
| System Size | Annual Generation | Annual Saving | Payback |
|-------------|-------------------|---------------|---------|
| 3kW | ~2,600 kWh | £350–£500 | 8–10 years |
| 4kW | ~3,400 kWh | £450–£700 | 7–9 years |
| 5kW+ | ~4,200 kWh | £550–£850 | 6–8 years |

*Includes Smart Export Guarantee payments at ~15p/kWh export rate.*

## Data Sources

- [Energy Saving Trust](https://energysavingtrust.org.uk/) — savings estimates
- [Ofgem](https://www.ofgem.gov.uk/) — energy price cap data
- [EPC Open Data](https://epc.opendatacommunities.org/) — property energy ratings
- [Great British Energy](https://greatbritishenergy.com/government-grants/) — grant eligibility information
- [Carbon Intensity API](https://carbonintensity.org.uk/) — grid carbon data

## How Energy Grants Work

The UK government funds several schemes to help homeowners improve energy efficiency:

1. **[ECO4 Scheme](https://greatbritishenergy.com/eco4-scheme/)** — Energy Company Obligation. Major energy suppliers fund free improvements for eligible households. This is the biggest scheme, covering insulation, heating, and renewable installations worth up to £15,000.

2. **[Great British Insulation Scheme](https://greatbritishenergy.com/gbis/)** — Specifically for insulation. Unlike ECO4, you don't need to be on benefits — homes in council tax bands A-D qualify regardless of income.

3. **[Boiler Upgrade Scheme](https://greatbritishenergy.com/boiler-upgrade-scheme/)** — A £7,500 voucher towards an air source or ground source heat pump. Open to any homeowner replacing a fossil fuel heating system.

4. **[Solar Panel Grants & Incentives](https://greatbritishenergy.com/solar-panel-grants/)** — While there's no direct solar grant for most homeowners, 0% VAT saves ~£1,000 and the Smart Export Guarantee pays you for excess electricity.

For a comprehensive overview of all available grants, see the [Great British Energy Government Grants Guide](https://greatbritishenergy.com/government-grants/).

## Contributing

PRs welcome. Especially interested in:
- Regional energy price variations
- More accurate heat pump COP data by climate zone
- Smart meter data integration

## License

MIT
