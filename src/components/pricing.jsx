import React from 'react';
import { Table, Button } from 'react-bootstrap';
import './pricing.css';

function Pricing() {
  const featureRows = [
    {
      name: 'Free breakfast',
      basic: true,
      regular: true,
      deluxe: true,
    },
    {
      name: 'Free Champagne',
      basic: true,
      regular: true,
      deluxe: true,
    },
    {
      name: 'Special Treatment',
      basic: true,
      regular: true,
      deluxe: true,
    },
    {
      name: '24/7 Full Support',
      basic: false,
      regular: false,
      deluxe: true,
    },
    {
      name: 'Delicious dinar',
      basic: false,
      regular: true,
      deluxe: true,
    },
  ];

  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        {/* Header Section */}
        <div className="pricing-header text-center">
          <div className="pricing-subtitle">
            <span className="pricing-line">
              <i className="dash"></i>
              <i className="solid"></i>
            </span>
            <span className="pricing-script">Pricing Plan</span>
            <span className="pricing-line">
              <i className="solid"></i>
              <i className="dash"></i>
            </span>
          </div>
          <h2 className="pricing-title">Choose Your Pricing Plan</h2>
        </div>

        {/* Tabel Bootstrap Pricing Plan */}
        <div className="table-responsive shadow-sm rounded bg-white p-3">
          <Table bordered hover className="align-middle text-center mb-0 pricing-bootstrap-table">
            <thead className="table-dark">
              <tr>
                <th className="text-start py-3 px-4" style={{ width: '28%' }}>
                  Package Features
                </th>
                <th className="py-3" style={{ width: '24%' }}>
                  <div className="fw-bold fs-5">Basic Package</div>
                  <div className="text-info fs-4 fw-bold mt-1">
                    $55 <small className="text-light fs-6 fw-normal">/ Week</small>
                  </div>
                </th>
                <th className="py-3" style={{ width: '24%' }}>
                  <div className="fw-bold fs-5">Regular Package</div>
                  <div className="text-info fs-4 fw-bold mt-1">
                    $60 <small className="text-light fs-6 fw-normal">/ Week</small>
                  </div>
                </th>
                <th className="py-3" style={{ width: '24%' }}>
                  <div className="fw-bold fs-5">Deluxe Package</div>
                  <div className="text-info fs-4 fw-bold mt-1">
                    $80 <small className="text-light fs-6 fw-normal">/ Week</small>
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              {featureRows.map((feat, idx) => (
                <tr key={idx}>
                  <td className="text-start fw-medium px-4 py-3">
                    <i className="bi bi-arrow-right text-info me-2"></i>
                    {feat.name}
                  </td>
                  <td>
                    {feat.basic ? (
                      <i className="bi bi-check-circle-fill text-success fs-5"></i>
                    ) : (
                      <i className="bi bi-x-circle text-muted fs-5"></i>
                    )}
                  </td>
                  <td>
                    {feat.regular ? (
                      <i className="bi bi-check-circle-fill text-success fs-5"></i>
                    ) : (
                      <i className="bi bi-x-circle text-muted fs-5"></i>
                    )}
                  </td>
                  <td>
                    {feat.deluxe ? (
                      <i className="bi bi-check-circle-fill text-success fs-5"></i>
                    ) : (
                      <i className="bi bi-x-circle text-muted fs-5"></i>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr className="table-light">
                <td className="text-start fw-bold px-4 py-3">Action</td>
                <td className="py-3">
                  <Button href="#contact" variant="outline-primary" className="w-75 fw-semibold">
                    Choose Plan
                  </Button>
                </td>
                <td className="py-3">
                  <Button href="#contact" variant="primary" className="w-75 fw-semibold">
                    Choose Plan
                  </Button>
                </td>
                <td className="py-3">
                  <Button href="#contact" variant="outline-primary" className="w-75 fw-semibold">
                    Choose Plan
                  </Button>
                </td>
              </tr>
            </tfoot>
          </Table>
        </div>
      </div>
    </section>
  );
}

export default Pricing;