'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [showWorkshopModal, setShowWorkshopModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [videoTitle, setVideoTitle] = useState('');

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Promo Strip */}
      <div className="promo-strip">
        <div className="promo-strip-inner">
          <span className="promo-strip-badge">🔥 LIMITED SEATS</span>
          <span className="promo-strip-text">
            Join our <strong>2-Day AI + Digital Marketing Workshop</strong> — 
            <span className="promo-orig">₹4,999</span>
            <span className="promo-price">₹49 only!</span>
          </span>
          <button className="promo-strip-cta" onClick={() => setShowWorkshopModal(true)}>Enroll Now →</button>
        </div>
      </div>

      {/* Workshop Modal */}
      {showWorkshopModal && (
        <div 
          className="modal-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10,10,15,0.6)',
            backdropFilter: 'blur(8px)',
            zIndex: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            overflowY: 'auto'
          }}
          onClick={(e) => e.target === e.currentTarget && setShowWorkshopModal(false)}
        >
          <div style={{
            background: 'var(--white)',
            borderRadius: '20px',
            width: '100%',
            maxWidth: '460px',
            overflow: 'hidden',
            boxShadow: '0 32px 80px rgba(0,0,0,0.25)',
            position: 'relative'
          }}>
            <button 
              onClick={() => setShowWorkshopModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                cursor: 'pointer',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10
              }}
            >✕</button>

            <div style={{
              background: 'linear-gradient(135deg, #0D0505 0%, #2a0505 100%)',
              padding: '32px 32px 24px',
              color: 'white'
            }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'var(--accent)',
                color: 'white',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '1px',
                padding: '4px 12px',
                borderRadius: '50px',
                marginBottom: '14px'
              }}>🔥 2-Day Live Workshop</div>
              
              <h3 style={{
                fontFamily: 'var(--display)',
                fontSize: '1.6rem',
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.2,
                marginBottom: '16px'
              }}>AI + Digital Marketing<br/><em style={{ color: '#FCA5A5' }}>Masterclass</em></h3>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
                <span style={{
                  textDecoration: 'line-through',
                  color: 'rgba(255,255,255,0.4)',
                  fontFamily: 'var(--num)',
                  fontSize: '1rem'
                }}>₹4,999</span>
                <span style={{
                  fontFamily: 'var(--num)',
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: '#fcd34d'
                }}>₹49</span>
                <span style={{
                  background: 'rgba(252,211,77,0.15)',
                  border: '1px solid rgba(252,211,77,0.3)',
                  color: '#fcd34d',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: '50px'
                }}>98% OFF</span>
              </div>
              
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>✅ Live Sessions</span>
                <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>✅ Certificate</span>
                <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>✅ Recordings</span>
              </div>
            </div>

            <div style={{ padding: '24px 32px 32px' }}>
              <div style={{
                fontFamily: 'var(--display)',
                fontSize: '1rem',
                fontWeight: 700,
                color: 'var(--ink)',
                marginBottom: '16px'
              }}>Reserve Your Seat Now</div>
              
              <input 
                type="text" 
                placeholder="Your full name"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  border: '1.5px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--body)',
                  color: 'var(--ink)',
                  outline: 'none',
                  marginBottom: '12px',
                  boxSizing: 'border-box'
                }}
              />
              
              <input 
                type="tel" 
                placeholder="WhatsApp number (+91)"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  border: '1.5px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--body)',
                  color: 'var(--ink)',
                  outline: 'none',
                  marginBottom: '12px',
                  boxSizing: 'border-box'
                }}
              />
              
              <input 
                type="email" 
                placeholder="Email address"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  border: '1.5px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--body)',
                  color: 'var(--ink)',
                  outline: 'none',
                  marginBottom: '18px',
                  boxSizing: 'border-box'
                }}
              />
              
              <button style={{
                width: '100%',
                padding: '14px',
                background: 'var(--accent)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius)',
                fontSize: '0.98rem',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'var(--body)',
                letterSpacing: '0.2px',
                marginBottom: '12px'
              }}>🔥 Enroll for ₹49 Now →</button>
              
              <div style={{
                fontSize: '0.72rem',
                color: 'var(--muted)',
                textAlign: 'center',
                marginTop: '10px'
              }}>🔒 Secure payment · Instant confirmation on WhatsApp</div>
            </div>
          </div>
        </div>
      )}

      {/* Video Modal */}
      {showVideoModal && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.92)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setShowVideoModal(false)}
        >
          <div style={{ width: '100%', maxWidth: '800px', position: 'relative' }}>
            <button 
              onClick={() => setShowVideoModal(false)}
              style={{
                position: 'absolute',
                top: '-44px',
                right: 0,
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '1.5rem',
                cursor: 'pointer',
                opacity: 0.7
              }}
            >✕</button>
            <div style={{ color: 'white', fontSize: '0.88rem', marginBottom: '12px', opacity: 0.7 }}>{videoTitle}</div>
            <iframe
              src={videoUrl}
              style={{
                width: '100%',
                aspectRatio: '16/9',
                borderRadius: '12px',
                border: 'none'
              }}
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="nav-inner">
          <a className="nav-logo" href="#" style={{ gap: 0, padding: '4px 0' }}>
            <svg width="110" height="29" viewBox="0 0 753 198" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M368.641 55.0599C364.991 53.9699 361.591 52.2799 357.941 51.1499C344.571 47.0399 311.721 42.1599 305.611 59.2899C298.901 78.1199 334.171 85.8399 346.411 91.0299C366.401 99.5199 383.381 112.31 384.681 135.83C386.231 163.96 365.911 182.27 340.341 188.53C315.411 194.64 285.481 191.78 262.061 181.45L269.901 149.6C279.421 153.84 289.481 157.33 299.841 158.94C312.961 160.97 339.281 162.21 343.021 145.18C347.381 125.36 317.371 119.47 304.051 114.03C279.381 103.94 259.101 86.5699 265.141 57.0899C273.951 14.0999 333.121 10.3699 367.201 20.5099C368.701 20.9599 376.971 23.5499 377.231 24.4899L368.631 55.0499L368.641 55.0599Z" fill="#EA2525"/>
              <path d="M41.97 14.7695H0V191.95H41.97V14.7695Z" fill="#EA2525"/>
            </svg>
          </a>
          <div className="nav-links">
            <button className="nav-link active">Home</button>
            <button className="nav-link">Courses</button>
            <button className="nav-link">About</button>
            <button className="nav-link">Jobs</button>
            <button className="nav-link">Blog</button>
          </div>
          <div className="nav-right">
            <button className="nav-cta" onClick={() => setShowWorkshopModal(true)}>Enroll Now</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="page active" role="main">
        {/* Hero Section */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-bg-grid" aria-hidden="true"></div>
          <div className="hero-glow" aria-hidden="true"></div>
          <div className="hero-inner">
            <div className="hero-kicker">
              <div className="hero-kicker-dot">🎓</div>
              India&apos;s #1 AI-Infused Digital Marketing Institute · 4.9★ Rating
            </div>

            <h1 id="hero-heading" className="hero-headline">
              Build a <span className="hero-salary-highlight">₹50K–₹1L/month</span><br/>
              career using AI &<br/>Digital Marketing
            </h1>

            <p className="hero-sub">India&apos;s most job-ready digital education. Master AI tools, Google Ads, SEO, Social Media & Freelancing — with real projects, live mentors, and guaranteed placement support.</p>

            <div className="hero-actions">
              <button className="hero-cta-primary" onClick={() => setShowWorkshopModal(true)}>
                🚀 Join Free AI Workshop — ₹49
              </button>
              <button className="hero-cta-secondary">
                📞 Free Career Counseling
              </button>
            </div>

            <div className="hero-trust-row">
              <div className="hero-trust-item">
                <div className="hero-trust-avatars" style={{ display: 'flex' }}>
                  <div className="trust-av" style={{ background: '#EA2525' }}>RK</div>
                  <div className="trust-av" style={{ background: '#7c3aed' }}>PS</div>
                  <div className="trust-av" style={{ background: '#059669' }}>AM</div>
                  <div className="trust-av" style={{ background: '#d97706' }}>VG</div>
                  <div className="trust-av" style={{ background: '#e11d48' }}>NK</div>
                </div>
                <span><strong>2,400+</strong> students trained</span>
              </div>
              <span className="hero-trust-sep">·</span>
              <div className="hero-trust-item">
                <span style={{ color: '#fbbf24' }}>★★★★★</span>
                <span><strong>4.9/5</strong> avg rating</span>
              </div>
              <span className="hero-trust-sep">·</span>
              <div className="hero-trust-item">
                <span>🏆</span>
                <span><strong>90%</strong> placement rate</span>
              </div>
              <span className="hero-trust-sep">·</span>
              <div className="hero-trust-item">
                <span>🤖</span>
                <span>AI tools in <strong>every course</strong></span>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="hero-stats container" role="region" aria-label="Key statistics">
            <div className="hero-stat">
              <div className="hs-num">2,400+</div>
              <div className="hs-label">Active Learners</div>
            </div>
            <div className="hero-stat">
              <div className="hs-num">90%</div>
              <div className="hs-label">Placement Rate</div>
            </div>
            <div className="hero-stat">
              <div className="hs-num">₹1.2L</div>
              <div className="hs-label">Avg. First Salary/mo</div>
            </div>
            <div className="hero-stat">
              <div className="hs-num">50+</div>
              <div className="hs-label">Hiring Partners</div>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <div className="trust-bar">
          <div className="trust-bar-inner">
            <span className="trust-bar-label">Our students work at</span>
            <div className="trust-logos">
              <div className="trust-logos-track">
                {['Google', 'Meta', 'Zomato', 'Flipkart', 'Accenture', 'Infosys', 'Swiggy', 'Razorpay', 'Ola', 'Byju\'s', 'Google', 'Meta', 'Zomato', 'Flipkart', 'Accenture', 'Infosys', 'Swiggy', 'Razorpay', 'Ola', 'Byju\'s'].map((company, i) => (
                  <span key={i} className="trust-logo">{company}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AI USP Section */}
        <section style={{
          background: 'var(--ink)',
          padding: '80px 0 0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-100px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(234,37,37,0.12) 0%, transparent 70%)',
            pointerEvents: 'none'
          }}></div>
          
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px', position: 'relative', zIndex: 1 }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(252,211,77,0.1)',
                border: '1px solid rgba(252,211,77,0.25)',
                color: '#fcd34d',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '1px',
                padding: '6px 16px',
                borderRadius: '50px',
                marginBottom: '20px'
              }}>🏆 India&apos;s #1 AI-Infused Digital Marketing Institute</div>
              
              <h2 style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.2,
                marginBottom: '16px'
              }}>We don&apos;t just teach marketing.<br/><em style={{ color: '#FCA5A5' }}>We teach marketing in the age of AI.</em></h2>
              
              <p style={{
                fontSize: '0.95rem',
                color: 'rgba(255,255,255,0.55)',
                maxWidth: '520px',
                margin: '0 auto',
                lineHeight: 1.7
              }}>Every IDS course is built around real AI tools — so you graduate job-ready, not just certificate-ready.</p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2px',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              position: 'relative',
              zIndex: 1
            }}>
              {[
                { icon: '🤖', title: 'AI Tools in Every Course', desc: 'ChatGPT, Gemini, Claude, Midjourney & 20+ AI tools integrated into every module.', tags: ['ChatGPT', 'Gemini', 'Claude'] },
                { icon: '⚡', title: 'AI Automation Mastery', desc: 'Automate repetitive tasks using AI workflows & n8n.', tags: ['n8n', 'Zapier AI', 'Make.com'] },
                { icon: '🎯', title: 'AI-Powered Ad Campaigns', desc: 'Run Meta & Google Ads with AI optimization.', tags: ['Meta Ads AI', 'Google PMax'] },
                { icon: '✍️', title: 'AI Content Creation', desc: 'Create 30 days of social content in 1 hour.', tags: ['Jasper', 'Copy.ai', 'Canva AI'] },
                { icon: '📊', title: 'AI SEO & Analytics', desc: 'Rank faster with AI-powered keyword research.', tags: ['Surfer SEO', 'Semrush AI'] },
                { icon: '🚀', title: 'Future-Proof Career', desc: 'AI won\'t replace marketers — it\'ll replace those who don\'t use it.', tags: [], cta: true }
              ].map((item, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.03)',
                  padding: '32px 28px',
                  position: 'relative',
                  overflow: 'hidden',
                  ...(item.cta && { background: 'rgba(234,37,37,0.08)' })
                }}>
                  <div style={{ fontSize: '2rem', marginBottom: '14px', display: 'block' }}>{item.icon}</div>
                  <div style={{
                    fontFamily: 'var(--display)',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: 'white',
                    marginBottom: '10px',
                    lineHeight: 1.3
                  }}>{item.title}</div>
                  <div style={{
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.7,
                    marginBottom: '14px'
                  }}>{item.desc}</div>
                  {item.tags.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {item.tags.map((tag, j) => (
                        <span key={j} style={{
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: 'rgba(255,255,255,0.5)',
                          fontSize: '0.68rem',
                          fontWeight: 600,
                          padding: '3px 10px',
                          borderRadius: '50px',
                          fontFamily: 'var(--mono)',
                          letterSpacing: '0.5px'
                        }}>{tag}</span>
                      ))}
                    </div>
                  )}
                  {item.cta && (
                    <button style={{
                      background: 'var(--accent)',
                      color: 'white',
                      border: 'none',
                      padding: '12px 24px',
                      borderRadius: 'var(--radius)',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'var(--body)',
                      marginTop: '8px',
                      width: '100%'
                    }}>Explore All Courses →</button>
                  )}
                </div>
              ))}
            </div>

            <div style={{
              borderTop: '1px solid rgba(255,255,255,0.06)',
              padding: '20px 0',
              overflow: 'hidden'
            }}>
              <div style={{
                fontSize: '0.6rem',
                fontWeight: 700,
                letterSpacing: '2px',
                color: 'rgba(255,255,255,0.2)',
                textAlign: 'center',
                marginBottom: '14px'
              }}>AI TOOLS YOU&apos;LL MASTER</div>
              <div style={{ overflow: 'hidden', position: 'relative' }}>
                <div style={{
                  display: 'flex',
                  gap: '32px',
                  animation: 'marqueeScroll 22s linear infinite',
                  width: 'max-content',
                  alignItems: 'center'
                }}>
                  {['🤖 ChatGPT', '✨ Gemini', '🧠 Claude', '🎨 Midjourney', '⚡ n8n', '🔗 Zapier', '📊 Surfer SEO', '🎯 Meta Ads AI', '📈 Google PMax', '✍️ Jasper', '🖼️ Canva AI', '📧 Mailchimp AI', '🔍 Semrush AI', '📱 Reels AI'].map((tool, i) => (
                    <span key={i} style={{
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'rgba(255,255,255,0.35)',
                      whiteSpace: 'nowrap',
                      padding: '4px 0',
                      transition: 'color 0.2s'
                    }}>{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Salary Outcomes Section */}
        <section style={{
          background: 'var(--ink)',
          padding: '80px 0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px', position: 'relative', zIndex: 1 }}>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '2px',
                color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase',
                marginBottom: '16px'
              }}>Career Outcomes</div>
              <h2 style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.2,
                marginBottom: '16px'
              }}>Real Salaries.<br/><em style={{ color: '#FCA5A5' }}>Real Students.</em></h2>
              <p style={{
                color: 'rgba(255,255,255,0.45)',
                maxWidth: '480px',
                margin: '12px auto 0',
                fontSize: '0.9rem',
                lineHeight: 1.7
              }}>These aren&apos;t averages — these are actual IDS alumni who went from beginners to professionals.</p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '48px',
              alignItems: 'start'
            }}>
              {/* Left: Student Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { initials: 'PS', name: 'Priya Sharma', role: 'Digital Marketing Freelancer · Delhi', salary: '₹75,000/mo', label: 'Earning in just 3 months', prev: '₹18K', gradient: 'linear-gradient(135deg,#EA2525,#c81e1e)' },
                  { initials: 'KM', name: 'Karan Malhotra', role: 'SEO Manager · TechStartup, Noida', salary: '₹55,000/mo', label: 'Placed within 45 days', prev: '₹22K', gradient: 'linear-gradient(135deg,#7c3aed,#5b21b6)' },
                  { initials: 'AS', name: 'Arjun Singh', role: 'Agency Owner · Bangalore', salary: '₹1.2L/mo', label: 'Running his own agency', prev: '₹30K', gradient: 'linear-gradient(135deg,#059669,#047857)' },
                  { initials: 'NJ', name: 'Neha Joshi', role: 'PPC Manager · E-commerce Brand', salary: '₹48,000/mo', label: 'First job after IDS', prev: 'Fresher', gradient: 'linear-gradient(135deg,#d97706,#b45309)' }
                ].map((student, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '20px',
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'center'
                  }}>
                    <div style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '12px',
                      background: student.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      flexShrink: 0
                    }}>{student.initials}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontFamily: 'var(--display)',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        color: 'white',
                        marginBottom: '4px'
                      }}>{student.name}</div>
                      <div style={{
                        fontSize: '0.78rem',
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: '8px'
                      }}>{student.role}</div>
                      <div style={{
                        fontFamily: 'var(--num)',
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: '#4ade80',
                        marginBottom: '2px'
                      }}>{student.salary}</div>
                      <div style={{
                        fontSize: '0.72rem',
                        color: 'rgba(255,255,255,0.4)'
                      }}>{student.label}</div>
                    </div>
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px',
                      flexShrink: 0
                    }}>
                      <div style={{
                        fontSize: '0.75rem',
                        color: 'rgba(255,255,255,0.4)',
                        fontWeight: 600
                      }}>{student.prev}</div>
                      <div style={{
                        fontSize: '1.2rem',
                        color: '#4ade80'
                      }}>↑</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right: Salary Ranges & Guarantee */}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ marginBottom: '32px' }}>
                  <div style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '2px',
                    color: 'rgba(255,255,255,0.35)',
                    textTransform: 'uppercase',
                    marginBottom: '16px'
                  }}>Average Salary Range by Role</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { role: 'Digital Mktg Manager', width: '72%', range: '₹50K–90K', color: 'linear-gradient(90deg,#EA2525,#7c3aed)' },
                      { role: 'SEO/Content Specialist', width: '55%', range: '₹30K–60K', color: 'linear-gradient(90deg,#EA2525,#7c3aed)' },
                      { role: 'PPC/Ads Manager', width: '65%', range: '₹40K–80K', color: 'linear-gradient(90deg,#EA2525,#7c3aed)' },
                      { role: 'Freelancer (1 yr)', width: '85%', range: '₹50K–1.5L', color: 'linear-gradient(90deg,#4ade80,#059669)' },
                      { role: 'Agency Owner', width: '95%', range: '₹1L–5L', color: 'linear-gradient(90deg,#fcd34d,#d97706)' }
                    ].map((item, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                          fontSize: '0.8rem',
                          color: 'rgba(255,255,255,0.6)',
                          width: '160px',
                          flexShrink: 0
                        }}>{item.role}</div>
                        <div style={{
                          flex: 1,
                          height: '8px',
                          background: 'rgba(255,255,255,0.06)',
                          borderRadius: '4px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            height: '100%',
                            width: item.width,
                            background: item.color,
                            borderRadius: '4px'
                          }}></div>
                        </div>
                        <div style={{
                          fontFamily: 'var(--num)',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: '#4ade80',
                          whiteSpace: 'nowrap'
                        }}>{item.range}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{
                  background: 'rgba(234,37,37,0.08)',
                  border: '1px solid rgba(234,37,37,0.2)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '24px'
                }}>
                  <div style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'white',
                    marginBottom: '8px'
                  }}>💡 The IDS Guarantee</div>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'rgba(255,255,255,0.55)',
                    lineHeight: 1.7,
                    marginBottom: '16px'
                  }}>Complete any IDS flagship program and apply to 10+ jobs — if you don&apos;t get placed within 90 days, we give you 6 months of free mentorship.</p>
                  <button style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'var(--accent)',
                    color: 'white',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    padding: '10px 20px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    transition: 'background 0.2s'
                  }}>View Placement Details →</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Placement Process Section */}
        <section style={{
          background: 'var(--ink)',
          padding: '80px 0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '2px',
                color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase',
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'center'
              }}>How It Works</div>
              <h2 style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.2,
                marginBottom: '16px'
              }}>From Enrollment to <em style={{ color: '#FCA5A5' }}>First Salary</em></h2>
              <p style={{
                color: 'var(--muted)',
                maxWidth: '520px',
                margin: '12px auto 0',
                fontSize: '0.9rem',
                lineHeight: 1.7
              }}>Our proven 5-step placement process has helped 2,000+ students land their dream jobs.</p>
            </div>

            {/* 5 Steps */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '24px',
              marginBottom: '48px',
              position: 'relative'
            }}>
              {[
                { num: '1', title: 'Enroll & Learn', sub: 'Join your program. Live + recorded sessions, projects, and mentors.', gradient: 'linear-gradient(135deg,#EA2525,#c81e1e)' },
                { num: '2', title: 'Build Portfolio', sub: 'Complete 5+ real-world projects. Build a portfolio employers love.', gradient: 'linear-gradient(135deg,#7c3aed,#5b21b6)' },
                { num: '3', title: 'Get Certified', sub: 'Earn IDS + Google/Meta certifications. Boost your profile.', gradient: 'linear-gradient(135deg,#0891b2,#0e7490)' },
                { num: '4', title: 'Placement Support', sub: 'Resume review, mock interviews, LinkedIn optimization.', gradient: 'linear-gradient(135deg,#d97706,#b45309)' },
                { num: '5', title: 'Get Hired! 🎉', sub: 'Apply to 50+ partner companies. 90% placement rate.', gradient: 'linear-gradient(135deg,#059669,#047857)' }
              ].map((step, i) => (
                <div key={i} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  position: 'relative'
                }}>
                  <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    background: step.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontFamily: 'var(--display)',
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    marginBottom: '16px'
                  }}>{step.num}</div>
                  <div style={{
                    fontFamily: 'var(--display)',
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'white',
                    marginBottom: '8px'
                  }}>{step.title}</div>
                  <div style={{
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.6
                  }}>{step.sub}</div>
                </div>
              ))}
            </div>

            {/* Outcome Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
              marginTop: '48px'
            }}>
              {[
                { icon: '🏢', title: 'Hiring Partners', val: '50+', desc: 'Companies actively hiring IDS alumni including Google, Zomato, Swiggy, and more.' },
                { icon: '⏱️', title: 'Avg. Time to Placement', val: '47 Days', desc: 'From course completion to receiving an offer letter, on average.' },
                { icon: '📈', title: 'Salary Hike', val: '2.8× Average', desc: 'Students see an average 2.8× salary increase after completing IDS programs.' }
              ].map((card, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px 24px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '2.4rem', marginBottom: '12px' }}>{card.icon}</div>
                  <div style={{
                    fontFamily: 'var(--display)',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: 'rgba(255,255,255,0.7)',
                    marginBottom: '8px'
                  }}>{card.title}</div>
                  <div style={{
                    fontFamily: 'var(--num)',
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    color: '#4ade80',
                    marginBottom: '8px'
                  }}>{card.val}</div>
                  <div style={{
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.6
                  }}>{card.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hiring Partners Section */}
        <section style={{
          background: 'var(--ink)',
          padding: '80px 0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '2px',
                color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase',
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'center'
              }}>Trusted By Employers</div>
              <h2 style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.2,
                marginBottom: '16px'
              }}>Our Students Work at <em style={{ color: '#FCA5A5' }}>Top Companies</em></h2>
              <p style={{
                color: 'var(--muted)',
                maxWidth: '480px',
                margin: '12px auto 0',
                fontSize: '0.9rem',
                lineHeight: 1.7
              }}>IDS graduates are hired by India&apos;s fastest-growing startups and established brands.</p>
            </div>

            {/* 12 Partner Logos */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: '16px'
            }}>
              {['Google', 'Meta', 'Zomato', 'Swiggy', 'Flipkart', 'Razorpay', 'Accenture', 'Infosys', 'Ola', 'Byju\'s', 'Zepto', 'Meesho'].map((company, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.7)',
                  transition: 'all 0.2s',
                  cursor: 'pointer'
                }}>
                  {company}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why IDS Section */}
        <section style={{
          background: 'var(--ink)',
          padding: '80px 0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '64px',
              alignItems: 'start'
            }}>
              {/* Left: Features */}
              <div>
                <div style={{
                  fontFamily: 'var(--mono)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  letterSpacing: '2px',
                  color: 'rgba(255,255,255,0.5)',
                  textTransform: 'uppercase',
                  marginBottom: '16px'
                }}>Why Choose IDS</div>
                <h2 style={{
                  fontFamily: 'var(--display)',
                  fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                  fontWeight: 700,
                  color: 'white',
                  lineHeight: 1.2,
                  marginBottom: '16px'
                }}>Education built for <em style={{ color: '#FCA5A5' }}>real outcomes,</em> not just certificates.</h2>
                <p style={{
                  fontSize: '0.95rem',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 1.7,
                  marginBottom: '32px'
                }}>We don&apos;t just teach theory. Every course at IDS is designed around real-world application — so you can apply what you learn from day one.</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {[
                    { icon: '🏭', title: 'Industry-Led Curriculum', desc: 'Built by practitioners from Google, Meta, top agencies & startups — not textbook authors.' },
                    { icon: '🎯', title: 'Project-Based Learning', desc: 'Every course includes hands-on projects you can add directly to your portfolio.' },
                    { icon: '🏆', title: 'Verified Certificates', desc: 'IDS certificates are recognised by 200+ hiring companies across India.' },
                    { icon: '♾️', title: 'Lifetime Access', desc: 'Pay once, access forever. All future updates included at no extra charge.' }
                  ].map((feat, i) => (
                    <div key={i} style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ fontSize: '1.8rem', flexShrink: 0 }}>{feat.icon}</div>
                      <div>
                        <div style={{
                          fontFamily: 'var(--display)',
                          fontSize: '0.95rem',
                          fontWeight: 700,
                          color: 'white',
                          marginBottom: '4px'
                        }}>{feat.title}</div>
                        <div style={{
                          fontSize: '0.82rem',
                          color: 'rgba(255,255,255,0.5)',
                          lineHeight: 1.6
                        }}>{feat.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Testimonials */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {[
                  { name: 'Rahul Kumar', role: 'Freelance Digital Marketer · Delhi', text: '"IDS completely changed my career trajectory. The Digital Marketing course was so practical — I landed my first ₹40k/month client within 60 days of completing it."', result: '📈 ₹40,000/month in 60 days' },
                  { name: 'Priya Sharma', role: 'Data Analyst · Bangalore', text: '"The Data Science pathway at IDS gave me exactly what I needed to switch careers from marketing to analytics. Got placed at a funded startup within 3 months."', result: '🚀 Career switch in 3 months' },
                  { name: 'Aryan Mehta', role: 'AI Developer · Mumbai', text: '"The AI & ML course is genuinely cutting edge. I\'m building real LLM-powered tools now. No other platform in India covers this depth of material."', result: '🤖 Building AI products' }
                ].map((proof, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '24px'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '12px'
                    }}>
                      <div>
                        <div style={{
                          fontFamily: 'var(--display)',
                          fontSize: '0.95rem',
                          fontWeight: 700,
                          color: 'white',
                          marginBottom: '2px'
                        }}>{proof.name}</div>
                        <div style={{
                          fontSize: '0.78rem',
                          color: 'rgba(255,255,255,0.5)'
                        }}>{proof.role}</div>
                      </div>
                      <div style={{ color: '#fbbf24' }}>★★★★★</div>
                    </div>
                    <p style={{
                      fontSize: '0.85rem',
                      color: 'rgba(255,255,255,0.6)',
                      lineHeight: 1.7,
                      marginBottom: '12px',
                      fontStyle: 'italic'
                    }}>{proof.text}</p>
                    <div style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: '#4ade80'
                    }}>{proof.result}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Learning Paths Section */}
        <section style={{
          background: 'var(--ink)',
          padding: '80px 0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '2px',
                color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase',
                marginBottom: '16px'
              }}>Structured Journeys</div>
              <h2 style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.2,
                marginBottom: '16px'
              }}>Learning <em style={{ color: '#FCA5A5' }}>Paths</em></h2>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px'
            }}>
              {[
                {
                  tag: '🏆 Most Popular',
                  title: 'Full-Stack Digital Marketer',
                  sub: 'Go from zero to a complete digital marketing professional — covering every channel, tool and strategy you need to get hired or freelance.',
                  courses: ['Digital Marketing Fundamentals', 'SEO Mastery', 'Google Ads', 'Social Media', 'Content Strategy'],
                  meta: '5 courses · ~80 hours',
                  featured: true
                },
                {
                  tag: '🤖 Future-Ready',
                  title: 'AI & Data Science Professional',
                  sub: 'Master AI tools, machine learning and data analysis to build a career at the cutting edge of technology.',
                  courses: ['Python for Data Science', 'AI & Prompt Engineering', 'Data Analytics'],
                  meta: '3+ courses · ~60 hours'
                },
                {
                  tag: '💼 Earn Online',
                  title: 'Freelance Business Builder',
                  sub: 'Build a sustainable freelance income — from finding clients to delivering results and scaling to an agency.',
                  courses: ['Freelancing Foundations', 'Client Acquisition', 'Agency Scaling'],
                  meta: '3+ courses · ~50 hours'
                }
              ].map((path, i) => (
                <div key={i} style={{
                  background: path.featured ? 'linear-gradient(135deg, rgba(234,37,37,0.15), rgba(124,58,237,0.15))' : 'rgba(255,255,255,0.03)',
                  border: path.featured ? '1px solid rgba(234,37,37,0.3)' : '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  position: 'relative'
                }}>
                  {path.featured && (
                    <div style={{
                      position: 'absolute',
                      top: '-12px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: 'var(--accent)',
                      color: 'white',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '4px 12px',
                      borderRadius: '50px'
                    }}>Featured</div>
                  )}
                  <div style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'rgba(255,255,255,0.6)'
                  }}>{path.tag}</div>
                  <div>
                    <h3 style={{
                      fontFamily: 'var(--display)',
                      fontSize: '1.2rem',
                      fontWeight: 700,
                      color: 'white',
                      lineHeight: 1.3,
                      marginBottom: '8px'
                    }}>{path.title}</h3>
                    <p style={{
                      fontSize: '0.85rem',
                      color: 'rgba(255,255,255,0.5)',
                      lineHeight: 1.6
                    }}>{path.sub}</p>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {path.courses.map((course, j) => (
                      <span key={j} style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: 'rgba(255,255,255,0.6)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '6px 12px',
                        borderRadius: '50px'
                      }}>{course}</span>
                    ))}
                  </div>
                  <div style={{ marginTop: 'auto' }}>
                    <button style={{
                      width: '100%',
                      background: path.featured ? 'var(--accent)' : 'rgba(255,255,255,0.08)',
                      color: path.featured ? 'white' : 'rgba(255,255,255,0.8)',
                      border: path.featured ? 'none' : '1px solid rgba(255,255,255,0.1)',
                      padding: '12px 20px',
                      borderRadius: 'var(--radius)',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'var(--body)',
                      marginBottom: '12px'
                    }}>Explore Path →</button>
                    <div style={{
                      fontSize: '0.75rem',
                      color: 'rgba(255,255,255,0.4)',
                      textAlign: 'center'
                    }}>{path.meta}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Instructors Section */}
        <section style={{
          background: 'var(--ink)',
          padding: '80px 0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '2px',
                color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase',
                marginBottom: '16px'
              }}>Expert Faculty</div>
              <h2 style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.2,
                marginBottom: '16px'
              }}>Learn from the <em style={{ color: '#FCA5A5' }}>Best</em></h2>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '24px'
            }}>
              {[
                { initials: 'DS', name: '[Your Name]', title: 'Founder & Lead Instructor\nDigital Marketing Expert', exp: '8+', students: '2,400+', rating: '4.9★', gradient: 'linear-gradient(135deg,#EA2525,#7c3aed)' },
                { initials: 'AI', name: 'AI & ML Expert', title: 'ML Engineer · Ex-Google\nAI Tools Specialist', exp: '6+', students: '800+', rating: '4.8★', gradient: 'linear-gradient(135deg,#7c3aed,#0891b2)' },
                { initials: 'DE', name: 'Data Science Lead', title: 'Data Engineer · Ex-Flipkart\nAnalytics & BI Expert', exp: '7+', students: '600+', rating: '4.9★', gradient: 'linear-gradient(135deg,#059669,#0891b2)' },
                { initials: 'FE', name: 'Full Stack Developer', title: 'Web Dev Instructor\nReact · Node · Python', exp: '5+', students: '500+', rating: '4.8★', gradient: 'linear-gradient(135deg,#d97706,#e11d48)' }
              ].map((instructor, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px 24px',
                  textAlign: 'center'
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '16px',
                    background: instructor.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    margin: '0 auto 16px'
                  }}>{instructor.initials}</div>
                  <div style={{
                    fontFamily: 'var(--display)',
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'white',
                    marginBottom: '8px'
                  }}>{instructor.name}</div>
                  <div style={{
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.6,
                    marginBottom: '16px',
                    whiteSpace: 'pre-line'
                  }}>{instructor.title}</div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '12px',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    paddingTop: '16px'
                  }}>
                    <div>
                      <div style={{
                        fontFamily: 'var(--num)',
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: '#4ade80'
                      }}>{instructor.exp}</div>
                      <div style={{
                        fontSize: '0.7rem',
                        color: 'rgba(255,255,255,0.4)',
                        marginTop: '2px'
                      }}>Years Exp</div>
                    </div>
                    <div>
                      <div style={{
                        fontFamily: 'var(--num)',
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: '#4ade80'
                      }}>{instructor.students}</div>
                      <div style={{
                        fontSize: '0.7rem',
                        color: 'rgba(255,255,255,0.4)',
                        marginTop: '2px'
                      }}>Students</div>
                    </div>
                    <div>
                      <div style={{
                        fontFamily: 'var(--num)',
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: '#fbbf24'
                      }}>{instructor.rating}</div>
                      <div style={{
                        fontSize: '0.7rem',
                        color: 'rgba(255,255,255,0.4)',
                        marginTop: '2px'
                      }}>Rating</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section style={{
          background: 'var(--ink)',
          padding: '80px 0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div className="container">
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '2px',
                color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase',
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'center'
              }}>Student Stories</div>
              <h2 style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.2,
                marginBottom: '16px'
              }}>2,400+ Lives Changed. <em style={{ color: '#FCA5A5' }}>Real Results.</em></h2>
              <p style={{
                color: 'var(--muted)',
                maxWidth: '500px',
                margin: '12px auto 0',
                fontSize: '0.9rem',
                lineHeight: 1.7
              }}>Don&apos;t take our word for it — hear directly from students who transformed their careers with IDS.</p>
            </div>

            {/* Stats Row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '24px',
              marginBottom: '56px',
              textAlign: 'center'
            }}>
              {[
                { num: '2,400+', label: 'Students Trained' },
                { num: '4.9★', label: 'Average Rating' },
                { num: '90%', label: 'Placement Rate' },
                { num: '₹1.2L', label: 'Avg. First Salary' }
              ].map((stat, i) => (
                <div key={i}>
                  <div style={{
                    fontFamily: 'var(--num)',
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    color: '#4ade80',
                    marginBottom: '8px'
                  }}>{stat.num}</div>
                  <div style={{
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.5)'
                  }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Video Testimonials */}
            <div style={{ marginBottom: '56px' }}>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '2px',
                color: 'var(--accent)',
                marginBottom: '20px'
              }}>🎥 VIDEO TESTIMONIALS</div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '20px'
              }}>
                {[
                  { name: 'Priya Sharma', role: 'Freelancer · Delhi', emoji: '👩‍💼', quote: '"Zero experience to ₹25K/month in 45 days. IDS changed my life."', bg: 'linear-gradient(135deg,#1a0505,#2a0a0a)' },
                  { name: 'Rahul Verma', role: 'Digital Executive · Mumbai', emoji: '👨‍💻', quote: '"Got placed at ₹35K/month salary within 2 months. Best investment ever."', bg: 'linear-gradient(135deg,#0a0a1a,#1a1030)' },
                  { name: 'Anjali Mehta', role: 'Business Owner · Pune', emoji: '👩‍💼', quote: '"Saved ₹40K/month on agency costs. Now I run all campaigns myself."', bg: 'linear-gradient(135deg,#0a1a0a,#0a2010)' },
                  { name: 'Arjun Singh', role: 'Agency Owner · Bangalore', emoji: '👨‍🚀', quote: '"Built my own agency earning ₹1.2L/month. IDS gave me the foundation."', bg: 'linear-gradient(135deg,#1a1000,#2a1a00)' }
                ].map((video, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden'
                  }}>
                    <div 
                      onClick={() => {
                        setVideoUrl('https://www.youtube.com/embed/dQw4w9WgXcQ');
                        setVideoTitle(`${video.name} — ${video.role}`);
                        setShowVideoModal(true);
                      }}
                      style={{
                        width: '100%',
                        aspectRatio: '1',
                        background: video.bg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        cursor: 'pointer',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                    >
                      {video.emoji}
                      <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(0,0,0,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0,
                        transition: 'opacity 0.2s'
                      }} className="video-overlay">
                        <div style={{
                          width: '48px',
                          height: '48px',
                          background: 'rgba(255,255,255,0.9)',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.2rem',
                          color: 'var(--ink)'
                        }}>▶</div>
                      </div>
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                        padding: '16px',
                        color: 'white'
                      }}>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '2px' }}>{video.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>{video.role}</div>
                      </div>
                    </div>
                    <div style={{ padding: '16px' }}>
                      <div style={{ color: '#fbbf24', marginBottom: '8px' }}>★★★★★</div>
                      <p style={{
                        fontSize: '0.82rem',
                        color: 'rgba(255,255,255,0.6)',
                        lineHeight: 1.6,
                        fontStyle: 'italic'
                      }}>{video.quote}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Text Testimonials */}
            <div>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '2px',
                color: 'var(--accent)',
                marginBottom: '20px'
              }}>💬 WRITTEN REVIEWS</div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '20px'
              }}>
                {[
                  { text: 'I was a housewife with no work experience. IDS\'s Digital Marketing course gave me the confidence and skills to start my own content agency. I now earn ₹60,000/month working from home. The instructors are incredibly patient and supportive.', name: 'Sunita Agarwal', role: 'Content Agency Owner · Jaipur', avatar: 'S', bg: '#FEF2F2', color: 'var(--accent)', featured: true },
                  { text: 'The AI + Digital Marketing combo is a game changer. Within 3 months I went from a ₹18K salary job to earning ₹75K/month as a freelancer. The practical assignments made all the difference.', name: 'Karan Malhotra', role: 'SEO Freelancer · Noida', avatar: 'K', bg: '#f5f3ff', color: '#7c3aed' },
                  { text: 'Cleared my Google Ads certification in the first attempt after this course. Got a job at a Bangalore startup at ₹40K. The curriculum is up-to-date and very industry relevant.', name: 'Neha Joshi', role: 'PPC Executive · Bangalore', avatar: 'N', bg: '#ecfdf5', color: '#059669' },
                  { text: 'Best online learning experience I\'ve had. The community support and mentor access is unmatched. I got 3 clients in the first month itself after completing the freelancing module.', name: 'Vikram Nair', role: 'Digital Freelancer · Kochi', avatar: 'V', bg: '#fffbeb', color: '#d97706' },
                  { text: 'Joined as a complete beginner at 35 years old. The structured learning path and recorded sessions meant I could learn at my own pace. Got placed in 60 days!', name: 'Ritu Sharma', role: 'Social Media Manager · Delhi', avatar: 'R', bg: '#ecfeff', color: '#0891b2' },
                  { text: 'As a small business owner, I was spending ₹50K/month on a marketing agency. After IDS, I handle everything in-house and get better results. ROI was instant.', name: 'Mohit Gupta', role: 'Business Owner · Surat', avatar: 'M', bg: '#fff7ed', color: '#ea580c' }
                ].map((testi, i) => (
                  <div key={i} style={{
                    background: testi.featured ? 'rgba(234,37,37,0.08)' : 'rgba(255,255,255,0.03)',
                    border: testi.featured ? '1px solid rgba(234,37,37,0.2)' : '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column'
                  }}>
                    <div style={{
                      fontSize: '2rem',
                      color: 'rgba(255,255,255,0.1)',
                      marginBottom: '12px'
                    }}>"</div>
                    <p style={{
                      fontSize: '0.85rem',
                      color: 'rgba(255,255,255,0.6)',
                      lineHeight: 1.7,
                      marginBottom: '16px',
                      flex: 1
                    }}>{testi.text}</p>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      borderTop: '1px solid rgba(255,255,255,0.06)',
                      paddingTop: '16px'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        background: testi.bg,
                        color: testi.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '0.9rem'
                      }}>{testi.avatar}</div>
                      <div>
                        <div style={{
                          fontFamily: 'var(--display)',
                          fontSize: '0.9rem',
                          fontWeight: 700,
                          color: 'white',
                          marginBottom: '2px'
                        }}>{testi.name}</div>
                        <div style={{
                          fontSize: '0.75rem',
                          color: 'rgba(255,255,255,0.5)'
                        }}>{testi.role}</div>
                      </div>
                      <div style={{ marginLeft: 'auto', color: '#fbbf24' }}>★★★★★</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Jobs & Placement Section */}
        <section style={{
          background: 'var(--ink)',
          padding: '80px 0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div className="container">
            <div style={{ marginBottom: '48px' }}>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '2px',
                color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase',
                marginBottom: '16px'
              }}>Career Support</div>
              <h2 style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.2,
                marginBottom: '16px'
              }}>Jobs & <em style={{ color: '#FCA5A5' }}>Placements</em></h2>
              <p style={{
                fontSize: '1rem',
                color: 'var(--muted)',
                marginTop: '12px',
                maxWidth: '600px'
              }}>Start your career with our industry-focused internship program. Gain real-world experience and secure your dream job.</p>
            </div>

            {/* Stats Row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '20px',
              marginBottom: '48px'
            }}>
              {[
                { num: '90%', label: 'Placement Success Rate' },
                { num: '2,000+', label: 'Students Placed' },
                { num: '50+', label: 'Partner Companies' },
                { num: '6', label: 'Active Vacancies' }
              ].map((stat, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '24px',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontFamily: 'var(--num)',
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    color: '#4ade80',
                    marginBottom: '8px'
                  }}>{stat.num}</div>
                  <div style={{
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.5)'
                  }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Vacancies Grid */}
            <div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '24px'
              }}>
                <div style={{
                  background: 'rgba(234,37,37,0.1)',
                  border: '1px solid rgba(234,37,37,0.2)',
                  color: 'var(--accent)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  padding: '8px 16px',
                  borderRadius: '50px'
                }}>6 Active Positions</div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '20px'
              }}>
                {[
                  { title: 'Social Media Marketing Intern', company: 'Creative Agency Inc', salary: '₹10,000', location: 'Delhi, NCR', type: 'Remote', skills: ['Social Media', 'Content Creation', 'Canva'] },
                  { title: 'Digital Marketing Intern', company: 'TechCorp Solutions', salary: '₹8,000', location: 'Mumbai, Maharashtra', type: 'Hybrid', skills: ['SEO', 'Social Media', 'Content Writing'] },
                  { title: 'PPC Campaign Intern', company: 'Digital Solutions Ltd', salary: '₹9,000', location: 'Pune, Maharashtra', type: 'Hybrid', skills: ['Google Ads', 'PPC', 'Analytics'] },
                  { title: 'SEO Specialist Intern', company: 'E-commerce Giants', salary: '₹12,000', location: 'Bangalore, Karnataka', type: 'On-site', skills: ['SEO', 'Google Analytics', 'Keyword Research'] },
                  { title: 'Email Marketing Intern', company: 'Startup Hub', salary: '₹7,000', location: 'Hyderabad, Telangana', type: 'Remote', skills: ['Email Marketing', 'Automation', 'Analytics'] },
                  { title: 'Content Marketing Intern', company: 'Media House Pro', salary: '₹11,000', location: 'Chennai, Tamil Nadu', type: 'On-site', skills: ['Content Strategy', 'Writing', 'SEO'] }
                ].map((job, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '24px'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '16px'
                    }}>
                      <div>
                        <div style={{
                          fontFamily: 'var(--display)',
                          fontSize: '1rem',
                          fontWeight: 700,
                          color: 'white',
                          marginBottom: '4px'
                        }}>{job.title}</div>
                        <div style={{
                          fontSize: '0.82rem',
                          color: 'rgba(255,255,255,0.5)'
                        }}>{job.company}</div>
                      </div>
                      <div style={{
                        fontFamily: 'var(--num)',
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        color: '#4ade80',
                        textAlign: 'right'
                      }}>
                        {job.salary}
                        <div style={{
                          fontSize: '0.7rem',
                          color: 'rgba(255,255,255,0.4)',
                          fontWeight: 400
                        }}>/mo</div>
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      gap: '12px',
                      marginBottom: '16px',
                      flexWrap: 'wrap'
                    }}>
                      <span style={{
                        fontSize: '0.75rem',
                        color: 'rgba(255,255,255,0.5)',
                        background: 'rgba(255,255,255,0.05)',
                        padding: '4px 10px',
                        borderRadius: '50px'
                      }}>📍 {job.location}</span>
                      <span style={{
                        fontSize: '0.75rem',
                        color: 'rgba(255,255,255,0.5)',
                        background: 'rgba(255,255,255,0.05)',
                        padding: '4px 10px',
                        borderRadius: '50px'
                      }}>{job.type}</span>
                    </div>

                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px',
                      marginBottom: '16px'
                    }}>
                      {job.skills.map((skill, j) => (
                        <span key={j} style={{
                          background: 'rgba(234,37,37,0.1)',
                          border: '1px solid rgba(234,37,37,0.2)',
                          color: 'rgba(255,255,255,0.6)',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          padding: '4px 10px',
                          borderRadius: '50px'
                        }}>{skill}</span>
                      ))}
                    </div>

                    <button style={{
                      width: '100%',
                      background: 'var(--accent)',
                      color: 'white',
                      border: 'none',
                      padding: '12px',
                      borderRadius: 'var(--radius)',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'var(--body)'
                    }}>Apply Now →</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section style={{
          background: 'linear-gradient(135deg, #EA2525 0%, #C81E1E 40%, #7c3aed 100%)',
          padding: '72px 0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-100px',
            right: '-100px',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)'
          }}></div>
          
          <div className="container">
            <div style={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '40px',
              flexWrap: 'wrap'
            }}>
              <div>
                <h2 style={{
                  fontFamily: 'var(--display)',
                  fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
                  fontWeight: 400,
                  color: 'white',
                  lineHeight: 1.2,
                  letterSpacing: '-0.5px'
                }}>Ready to transform your <em style={{ fontStyle: 'italic' }}>career?</em></h2>
                <div style={{
                  fontSize: '0.95rem',
                  color: 'rgba(255,255,255,0.65)',
                  marginTop: '10px'
                }}>Join 2,400+ students who chose IDS for their digital future.</div>
              </div>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                alignItems: 'flex-start'
              }}>
                <button 
                  onClick={() => setShowWorkshopModal(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'white',
                    color: 'var(--accent)',
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    padding: '13px 28px',
                    borderRadius: 'var(--radius)',
                    border: 'none',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer'
                  }}
                >Start Your Journey Today →</button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{
          background: '#1c1c27',
          color: 'rgba(255,255,255,0.6)',
          padding: '72px 0 32px'
        }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
              gap: '48px',
              marginBottom: '64px'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <div style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '8px',
                    background: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--mono)',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    color: 'white'
                  }}>IDS</div>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'white' }}>Institute of Digital Studies</div>
                    <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px', textTransform: 'uppercase' }}>Future-Ready Education</div>
                  </div>
                </div>
                <div style={{
                  fontSize: '0.82rem',
                  lineHeight: 1.7,
                  marginBottom: '20px',
                  maxWidth: '260px'
                }}>India&apos;s most job-ready digital education institute. Master AI tools, get placed, build your future.</div>
              </div>

              <div>
                <h4 style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'white',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  marginBottom: '18px'
                }}>Courses</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Digital Marketing', 'AI & Machine Learning', 'Data Science', 'Web Development'].map((item, i) => (
                    <li key={i}>
                      <a href="#" style={{
                        fontSize: '0.83rem',
                        color: 'rgba(255,255,255,0.5)',
                        transition: 'color 0.18s'
                      }}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'white',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  marginBottom: '18px'
                }}>Company</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['About IDS', 'Our Story', 'Instructors', 'Contact Us'].map((item, i) => (
                    <li key={i}>
                      <a href="#" style={{
                        fontSize: '0.83rem',
                        color: 'rgba(255,255,255,0.5)',
                        transition: 'color 0.18s'
                      }}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'white',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  marginBottom: '18px'
                }}>Support</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Help Center', 'Student Portal', 'Technical Support'].map((item, i) => (
                    <li key={i}>
                      <a href="#" style={{
                        fontSize: '0.83rem',
                        color: 'rgba(255,255,255,0.5)',
                        transition: 'color 0.18s'
                      }}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'white',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  marginBottom: '18px'
                }}>Resources</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Blog', 'Free Resources', 'Webinars', 'Case Studies'].map((item, i) => (
                    <li key={i}>
                      <a href="#" style={{
                        fontSize: '0.83rem',
                        color: 'rgba(255,255,255,0.5)',
                        transition: 'color 0.18s'
                      }}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div style={{
              borderTop: '1px solid rgba(255,255,255,0.08)',
              padding: '24px 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              flexWrap: 'wrap'
            }}>
              <p style={{ fontSize: '0.78rem' }}>© 2024 IDS — Institute of Digital Studies. All rights reserved.</p>
              <div style={{ display: 'flex', gap: '20px' }}>
                {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, i) => (
                  <a key={i} href="#" style={{
                    fontSize: '0.78rem',
                    color: 'rgba(255,255,255,0.4)',
                    transition: 'color 0.18s'
                  }}>{item}</a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
