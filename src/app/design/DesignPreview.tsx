"use client";

import { useState } from "react";
import { Copy, Search } from "lucide-react";
import { Amount } from "@/components/ui/amount";
import { AmountField } from "@/components/ui/amount-field";
import { Button } from "@/components/ui/button";
import { CopyRow } from "@/components/ui/copy-row";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { PeopleCountPills, PeopleProgress, ProgressBar } from "@/components/ui/progress";
import { Slip, SlipRows, SlipSection, SlipStatus, SlipTear } from "@/components/ui/slip";
import { StatusPill, statusStyles, type Status } from "@/components/ui/status-pill";
import { TextField } from "@/components/ui/text-field";
import { showToast } from "@/components/ui/toast";

const group = { paid: 65, checking: 2, review: 1, unpaid: 32 };

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-4">
      <h2 className="text-h2">{title}</h2>
      {children}
    </section>
  );
}

function Collected({ kobo }: { kobo: number }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-body text-text-muted">Collected</p>
      <Amount kobo={kobo} size="hero" />
    </div>
  );
}

export function DesignPreview() {
  const [amountKobo, setAmountKobo] = useState<number | null>(5000000);

  return (
    <div className="min-h-screen bg-page text-text">
      <PageHeader />
      <PageHeader back={{ href: "/design", label: "Your details" }} />
      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-12">
        <h1 className="text-h1">Core components</h1>
        <div className="grid items-start gap-10 md:grid-cols-2 lg:grid-cols-3">
          <Section title="Buttons">
            <Button>Pay ₦50,000.00</Button>
            <Button loading>Getting your account number…</Button>
            <Button variant="outline" onClick={() => showToast("Link copied")}>
              <Copy aria-hidden />
              Copy link
            </Button>
            <Button variant="ghost">Pay by card instead</Button>
            <div className="on-brand flex flex-col rounded-control bg-brand p-5">
              <Button variant="outline">On brand blue</Button>
            </div>
          </Section>

          <Section title="Fields">
            <TextField label="First name" defaultValue="Tunde" />
            <TextField
              label="Phone (optional)"
              type="tel"
              defaultValue="0802 555 0193"
              hint="So the manager can reach you about this payment."
            />
            <TextField
              label="Email (optional)"
              type="email"
              defaultValue="tunde@example"
              error="Enter a full email address, like name@example.com."
            />
            <TextField
              label="Find a person"
              type="search"
              placeholder="Name or phone"
              icon={Search}
            />
            <AmountField label="Amount" value={amountKobo} onChange={setAmountKobo} />
          </Section>

          <Section title="Status pills">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(statusStyles) as Status[]).map((status) => (
                <StatusPill key={status} status={status} />
              ))}
            </div>
          </Section>

          <Section title="Messages">
            <Notice title="Everyone has paid" />
            <Notice tone="checking" title="You can’t pay right now">
              CrowdNest is reviewing this collection.
            </Notice>
            <Notice tone="danger" title="You haven’t paid yet">
              Something went wrong on our side.
            </Notice>
          </Section>

          <Section title="Payment slip">
            <Slip>
              <SlipSection>
                <SlipStatus status="paid" detail="Confirmed by CrowdNest" />
                <Amount kobo={5000000} size="hero" />
              </SlipSection>
              <SlipTear />
              <SlipSection>
                <SlipRows
                  rows={[
                    { label: "Collection", value: "2027 security levy" },
                    { label: "Paid to", value: "Palmview Estate Residents Association" },
                    { label: "Paid by", value: "Tunde Bello" },
                    { label: "Date", value: "13 December 2026, 3:24 pm" },
                    { label: "How", value: "Bank transfer" },
                    { label: "Reference", value: "CN-7KQ4-28MD" },
                  ]}
                />
              </SlipSection>
            </Slip>
          </Section>

          <Section title="Progress with a known group">
            <Slip>
              <SlipSection>
                <Collected kobo={325000000} />
              </SlipSection>
              <SlipTear />
              <SlipSection>
                <PeopleProgress {...group} />
                <PeopleCountPills {...group} />
              </SlipSection>
            </Slip>
          </Section>

          <Section title="Copyable account details">
            <Slip>
              <SlipSection>
                <CopyRow
                  label="Account number"
                  value="0123 456 789"
                  copyValue="0123456789"
                  size="lg"
                />
              </SlipSection>
              <SlipTear />
              <SlipSection>
                <CopyRow label="Exact amount" value="₦50,000.00" copyValue="50000.00" />
              </SlipSection>
            </Slip>
          </Section>

          <Section title="More than 200 people">
            <Slip>
              <SlipSection>
                <PeopleProgress paid={180} unpaid={60} />
                <PeopleCountPills paid={180} unpaid={60} />
              </SlipSection>
            </Slip>
          </Section>

          <Section title="Crowdfund goal">
            <ProgressBar value={124000000} max={200000000} label="62% of the goal raised" />
          </Section>
        </div>

        <Section title="Wide progress">
          <Slip>
            <SlipSection>
              <PeopleProgress {...group} />
            </SlipSection>
          </Slip>
        </Section>
      </main>
    </div>
  );
}
