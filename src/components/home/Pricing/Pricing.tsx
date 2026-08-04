import { useId, useState } from 'react';
import { billingPeriods, periodSuffix, pricingPlans } from '@/data/pricing';
import type { BillingPeriod } from '@/types';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { Grid } from '@/components/ui/Grid';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';
import './Pricing.css';

const VARIANT_CLASS = {
  default: '',
  highlight: 'style-2',
  contrast: 'style-2',
} as const;

const CTA_CLASS = {
  default: 'style-troke',
  highlight: 'style-fill animate-btn animate-dark',
  contrast: 'style-fill-white animate-btn animate-dark',
} as const;

const RULE_CLASS = {
  default: '',
  highlight: 'bg-primary',
  contrast: 'bg-white',
} as const;

export function Pricing() {
  const [period, setPeriod] = useState<BillingPeriod>('monthly');
  const baseId = useId();

  return (
    <section
      className="section-pricing flat-spacing flat-animate-tab"
      aria-labelledby="pricing-heading"
    >
      <div className="bg-img">
        <Media src="item/bg-4.png" alt="" width={1440} height={1081} />
      </div>

      <div className="container">
        <div className="s-header justify-content-center">
          <h2 className="text-display-2 letter-space--3 effectFade fadeUp" id="pricing-heading">
            How we can work together
          </h2>
        </div>

        <Tabs
          items={billingPeriods.map((item) => ({
            id: item.id,
            label: item.note ? (
              <span>
                {item.label} - <span className="text-primary">{item.note}</span>
              </span>
            ) : (
              item.label
            ),
          }))}
          active={period}
          onChange={(id) => setPeriod(id as BillingPeriod)}
          idBase={baseId}
        />

        <div className="tab-content">
          {billingPeriods.map((item) => (
            <TabPanel
              key={item.id}
              id={`${baseId}-panel-${item.id}`}
              labelledBy={`${baseId}-tab-${item.id}`}
              active={item.id === period}
            >
              <Grid cols={{ md: 2, lg: 3 }}>
                {pricingPlans.map((plan) => (
                  <div className={`wg-plan ${VARIANT_CLASS[plan.variant]}`.trim()} key={plan.id}>
                    {plan.variant !== 'default' && (
                      <>
                        <div className="bg-img bg-img_1 d-xl-block" />
                        {plan.variant === 'highlight' && (
                          <div className="bg-img bg-img_2">
                            <Media src="item/bg-2.png" alt="" width={416} height={625} />
                          </div>
                        )}
                      </>
                    )}

                    <div className={`br-line ${RULE_CLASS[plan.variant]}`.trim()} />
                    <p className="plan-name letter-space--1 fw-medium">{plan.name}</p>
                    <p className="plan-price h4">
                      {plan.variant === 'highlight' ? (
                        <span>
                          <span className="text-primary">{plan.price[item.id].charAt(0)}</span>
                          {plan.price[item.id].slice(1)}
                        </span>
                      ) : (
                        plan.price[item.id]
                      )}{' '}
                      <span className="text-body-2 fw-normal text-white-64 letter-space--1">
                        {periodSuffix[item.id]}
                      </span>
                    </p>
                    <p className="plan-desc text-white-64">{plan.description}</p>

                    <Button
                      href="#contactScroll"
                      variant="default"
                      className={`btn-action ${CTA_CLASS[plan.variant]} w-100`}
                    >
                      <span className="text-caption fw-medium">CHOOSE THIS PLAN</span>
                    </Button>

                    <ul className="benefit-list tf-list vertical">
                      <li className="benefit_title text-white-64">What’s included:</li>
                      {plan.features.map((feature) => (
                        <li key={feature}>
                          <span
                            className={plan.variant === 'highlight' ? 'text-primary' : undefined}
                            aria-hidden="true"
                          >
                            //
                          </span>{' '}
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </Grid>
            </TabPanel>
          ))}
        </div>
      </div>
    </section>
  );
}
