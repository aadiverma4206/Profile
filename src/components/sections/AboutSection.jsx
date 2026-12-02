import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { PageSection, RevealItem } from '../common/ScrollReveal';
import { Award, GraduationCap, Cpu, CheckCircle2, ShieldCheck, Code2, Globe2 } from 'lucide-react';

export default function AboutSection({ theme = 'dark' }) {
  const { education, certifications } = portfolioData;
  const isLight = theme === 'light';

  const pillars = [
    {
      icon: Code2,
      title: "React, Angular & 3D Web Apps",
      desc: "Building responsive production web apps with React 19, Angular, Tailwind CSS, Razor Views, and interactive Three.js / WebGL scenes."
    },
    {
      icon: Globe2,
      title: "Flutter Mobile (iOS & Android)",
      desc: "Shipping live Flutter apps on Apple App Store & Google Play Store with Socket.IO, OTP auth, payments, and Google Maps."
    },
    {
      icon: Cpu,
      title: "Node.js & ASP.NET Core Backends",
      desc: "Architecting secure REST APIs, JWT/RBAC auth, and high-concurrency MySQL, PostgreSQL, Supabase, and MongoDB databases."
    },
    {
      icon: ShieldCheck,
      title: "AWS, GCP & Cloud DevOps",
      desc: "Deploying scalable containerized workloads with AWS, Google Cloud Platform, Docker, Render, Railway, and Vercel."
    }
  ];

  return (
    <PageSection id="about">
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10
        }}
      >
        {/* Section Header */}
        <RevealItem style={{ marginBottom: '44px' }}>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '12px',
              color: 'var(--brand-blue)',
              fontWeight: 600,
              letterSpacing: '1px',
              marginBottom: '8px'
            }}
          >
            01 // BACKGROUND & PHILOSOPHY
          </div>
          <h2
            style={{
              fontSize: 'clamp(2.1rem, 3.8vw, 3rem)',
              color: 'var(--text-primary)',
              fontWeight: 800,
              letterSpacing: '-0.025em'
            }}
          >
            Full Stack <span className="gradient-text-cyan">Craftsmanship</span>
          </h2>
        </RevealItem>

        {/* 2-Column Responsive Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '28px'
          }}
        >
          {/* Left Column: Bio & Core Engineering Pillars */}
          <RevealItem
            delay={0.08}
            className="modern-card"
            style={{
              padding: 'clamp(22px, 3.5vw, 36px)',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px'
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '16px',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '18px',
                  fontWeight: 700
                }}
              >
                <Cpu size={20} color="var(--brand-blue)" />
                <span>Introduction — Aditya Kumar</span>
              </div>

              <p
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.7,
                  color: 'var(--text-primary)',
                  marginBottom: '16px',
                  fontWeight: 500
                }}
              >
                Hi, I’m <strong style={{ color: 'var(--brand-cyan)' }}>Aditya Kumar</strong> — a{' '}
                <strong style={{ color: 'var(--brand-blue)' }}>
                  Full Stack Web, Mobile (Flutter), React &amp; Cloud (AWS / GCP) Developer
                </strong>{' '}
                with hands-on production experience across government (NIC) and private engineering teams.
              </p>

              <p
                style={{
                  fontSize: '0.94rem',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)'
                }}
              >
                I specialize in building end-to-end applications — from live cross-platform Flutter apps on the Apple App Store &amp; Google Play Store (Frog Planner, Zold Gold, Rigga Rewards) and scalable React / Angular / ASP.NET Core MVC web platforms (FIFA All Stars, Post Matric Scholarship, Pickle Play) to cloud deployments on AWS, GCP, Docker, Render, and Vercel.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
                gap: '14px'
              }}
            >
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    style={{
                      padding: '16px',
                      borderRadius: '16px',
                      background: isLight ? 'rgba(241, 245, 249, 0.7)' : 'rgba(30, 41, 59, 0.45)',
                      border: '1px solid var(--border-subtle)',
                      transition: 'transform 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <Icon size={16} color="var(--brand-blue)" />
                      <div
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '13.5px',
                          fontWeight: 700,
                          color: 'var(--text-primary)'
                        }}
                      >
                        {p.title}
                      </div>
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {p.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealItem>

          {/* Right Column: Education & Verified Certifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Academic Credentials */}
            <RevealItem
              delay={0.14}
              className="modern-card"
              style={{
                padding: 'clamp(20px, 3vw, 32px)',
                borderRadius: '24px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '20px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '17px',
                  fontWeight: 700,
                  color: 'var(--text-primary)'
                }}
              >
                <GraduationCap size={20} color="var(--brand-blue)" />
                <span>Academic Credentials</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    style={{
                      padding: '16px',
                      borderRadius: '16px',
                      background: isLight ? 'rgba(241, 245, 249, 0.65)' : 'rgba(30, 41, 59, 0.4)',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '6px',
                        marginBottom: '4px'
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '15px',
                          fontWeight: 700,
                          color: 'var(--text-primary)'
                        }}
                      >
                        {edu.degree}
                      </div>
                      <span
                        style={{
                          fontFamily: 'JetBrains Mono, monospace',
                          fontSize: '12px',
                          fontWeight: 700,
                          color: 'var(--brand-blue)',
                          backgroundColor: isLight ? 'rgba(37, 99, 235, 0.08)' : 'rgba(0, 210, 255, 0.12)',
                          padding: '2px 8px',
                          borderRadius: '9999px'
                        }}
                      >
                        {edu.score}
                      </span>
                    </div>

                    <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                      {edu.institution}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      <span>{edu.period}</span>
                      <span>•</span>
                      <span style={{ color: '#10b981', fontWeight: 600 }}>{edu.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </RevealItem>

            {/* Verified Certifications & Experience Badges */}
            <RevealItem
              delay={0.22}
              className="modern-card"
              style={{
                padding: 'clamp(20px, 3vw, 32px)',
                borderRadius: '24px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '18px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '17px',
                  fontWeight: 700,
                  color: 'var(--text-primary)'
                }}
              >
                <Award size={20} color="#10b981" />
                <span>Verified Industry Experience</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '10px' }}>
                {certifications.map((c) => (
                  <div
                    key={c.title}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '14px',
                      background: isLight ? 'rgba(241, 245, 249, 0.65)' : 'rgba(30, 41, 59, 0.4)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px'
                    }}
                  >
                    <CheckCircle2 size={15} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {c.title}
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                        {c.issuer} • {c.duration}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </RevealItem>
          </div>
        </div>
      </div>
    </PageSection>
  );
}
