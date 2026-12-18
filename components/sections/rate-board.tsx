import Link from "next/link";
import { equipment } from "@/lib/data/equipment";
import { COMPANY } from "@/lib/constants";
import { Container } from "@/components/layout/container";

// The yard's rate board: every machine, its price and fleet count, one tap from a quote.
export function RateBoard() {
  return (
    <section aria-labelledby="rate-board-heading" className="border-b-2 border-ink bg-ink text-on-dark">
      <Container>
        <div className="py-10 lg:py-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 id="rate-board-heading" className="rate-heading font-heading text-2xl font-extrabold sm:text-3xl">
              Today&apos;s rates
            </h2>
            <p className="text-sm text-on-dark/70">
              Free yard pickup in Salinas or Lodi with proof of insurance. Delivery quoted by distance.
            </p>
          </div>

          <table className="rate-board mt-6 w-full border-collapse text-left">
            <thead>
              <tr className="text-sm text-on-dark/60">
                <th scope="col" className="py-3 pr-4 font-medium">Machine</th>
                <th scope="col" className="py-3 pr-4 text-right font-medium">Day</th>
                <th scope="col" className="py-3 pr-4 text-right font-medium">Week, limited time</th>
                <th scope="col" className="hidden py-3 pr-4 text-right font-medium sm:table-cell">In fleet</th>
                <th scope="col" className="hidden py-3 sm:table-cell"><span className="sr-only">Quote</span></th>
              </tr>
            </thead>
            <tbody>
              {equipment.map((machine) => (
                <tr key={machine.slug} className="border-t border-on-dark/20 align-middle">
                  <th scope="row" className="py-5 pr-4 font-normal">
                    <Link
                      href={`/equipment/${machine.slug}`}
                      className="rate-machine block font-heading text-lg font-bold leading-tight text-on-dark underline-offset-4 hover:underline sm:text-xl"
                    >
                      {machine.name}
                    </Link>
                    <span className="mt-1 block text-sm text-on-dark/65">{machine.type}</span>
                    <Link
                      href={`/quote?equipment=${machine.slug}`}
                      className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-lime underline underline-offset-4 sm:hidden"
                    >
                      Check availability
                    </Link>
                  </th>
                  <td className="rate-price py-5 pr-4 text-right text-lg sm:text-2xl">${machine.dailyRate}</td>
                  <td className="rate-price py-5 pr-4 text-right text-lg text-lime sm:text-2xl">{machine.weeklyRate}</td>
                  <td className="rate-price hidden py-5 pr-4 text-right text-lg sm:table-cell">{machine.unitsAvailable}</td>
                  <td className="hidden py-5 text-right sm:table-cell">
                    <Link
                      href={`/quote?equipment=${machine.slug}`}
                      className="inline-flex min-h-11 items-center whitespace-nowrap border-2 border-lime px-3 py-2 text-sm font-bold text-lime transition-colors hover:bg-lime hover:text-ink sm:px-4"
                      aria-label={`Check availability for the ${machine.name}`}
                    >
                      Check availability
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-6 text-sm text-on-dark/70">
            Need it today? Call or text{" "}
            <a href={COMPANY.phoneHref} className="font-semibold text-on-dark underline underline-offset-4">
              {COMPANY.phone}
            </a>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
