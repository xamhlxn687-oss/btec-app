export default function Home() {
  return (
    <div className="home-shell">
      <main className="home-main">
        <header className="site-header">
          <div>
            <p className="brand">BTEC Repair</p>
            <p className="brand-subtitle">ซ่อมอุปกรณ์ IT ออนไลน์ มั่นใจ ปลอดภัย</p>
          </div>
          <a href="#request" className="button primary small">แจ้งซ่อม</a>
        </header>

        <section className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow">✨ ระบบรับซ่อมอุปกรณ์ IT ออนไลน์</span>
            <h1>💖 ให้บริการซ่อมอุปกรณ์ IT พร้อมติดตามสถานะงานผ่านมือถือ</h1>
            <p>
              🎯 แจ้งซ่อมง่าย ไม่ต้องรอหนึ่งนาเคาน์เตอร์ ทีมงานรับอุปกรณ์ถึงบ้านและแจ้งสถานะทันทีผ่านข้อความ แล้วอีเมล
            </p>
            <div className="hero-actions">
              <a href="#request" className="button primary">🚀 แจ้งซ่อมทันที</a>
              <a href="#how-it-works" className="button secondary">📖 ดูขั้นตอนใช้งาน</a>
            </div>
            <div className="hero-badges">
              <span>⏰ รับตรวจซ่อม 24 ชั่วโมง</span>
              <span>✔️ บริการถึงหน้าบ้าน</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-status-card">
              <p className="hero-status-label">📊 สถานะล่าสุด</p>
              <h2>✅ กำลังตรวจสอบคำขอ</h2>
              <div className="status-row">
                <span>🎫 คำขอ #1024</span>
                <span>⚡ รับอุปกรณ์ภายใน 24 ชม.</span>
              </div>
            </div>
            <div className="hero-card-list">
              <article className="hero-mini-card">
                <div className="hero-icon">🖥️</div>
                <p>ซ่อมคอมพิวเตอร์</p>
              </article>
              <article className="hero-mini-card">
                <div className="hero-icon">📱</div>
                <p>โทรศัพท์มือถือ</p>
              </article>
              <article className="hero-mini-card">
                <div className="hero-icon">🌐</div>
                <p>อุปกรณ์เน็ตเวิร์ก</p>
              </article>
            </div>
          </div>
        </section>

        <section className="features-section">
          <article className="feature-card">
            <span className="feature-icon">✅</span>
            <div>
              <strong>📋 แจ้งซ่อมผ่านมือถือ</strong>
              <p>กรอกข้อมูลง่ายในไม่กี่ขั้นตอน พร้อมรับอัปเดตสถานะทันที</p>
            </div>
          </article>
          <article className="feature-card">
            <span className="feature-icon">🚚</span>
            <div>
              <strong>🏠 รับอุปกรณ์ถึงบ้าน</strong>
              <p>บริการรับและส่งอุปกรณ์สะดวกสำหรับทั้งองค์กรและบุคคลทั่วไป</p>
            </div>
          </article>
          <article className="feature-card">
            <span className="feature-icon">🔒</span>
            <div>
              <strong>🛡️ ปลอดภัยและเชื่อถือได้</strong>
              <p>อุปกรณ์ถูกจัดการด้วยมาตรฐานความปลอดภัยตลอดขั้นตอน</p>
            </div>
          </article>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-header">
            <p className="eyebrow">⚡ วิธีใช้งาน</p>
            <h2>3 ขั้นตอนง่าย ๆ เพื่อเริ่มใช้งานระบบ</h2>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">1</span>
              <h3>📝 แจ้งข้อมูลอุปกรณ์</h3>
              <p>ใส่รายละเอียดอุปกรณ์และอาการที่พบเพื่อให้ทีมงานประเมินได้รวดเร็ว</p>
            </article>
            <article className="step-card">
              <span className="step-number">2</span>
              <h3>🎯 เลือกรับบริการ</h3>
              <p>เลือกบริการรับอุปกรณ์ถึงบ้านหรือส่งที่สาขาได้ตามสะดวก</p>
            </article>
            <article className="step-card">
              <span className="step-number">3</span>
              <h3>📱 ติดตามสถานะ</h3>
              <p>ทราบผลการซ่อมและสถานะงานผ่านการแจ้งเตือนแบบเรียลไทม์</p>
            </article>
          </div>
        </section>

        <section className="request-section" id="request">
          <div className="section-header">
            <p className="eyebrow">💌 เริ่มแจ้งซ่อม</p>
            <h2>📝 กรอกข้อมูลเพื่อให้ทีมงานติดต่อกลับ</h2>
          </div>
          <div className="request-layout">
            <form className="request-form">
              <label>
                👤 ชื่อ-สกุล
                <input type="text" placeholder="เช่น สมชาย ใจดี" />
              </label>
              <label>
                📞 เบอร์โทรศัพท์
                <input type="tel" placeholder="08x-xxx-xxxx" />
              </label>
              <label>
                💻 ประเภทอุปกรณ์
                <select>
                  <option>คอมพิวเตอร์</option>
                  <option>โน้ตบุ๊ก</option>
                  <option>มือถือ</option>
                  <option>อุปกรณ์เน็ตเวิร์ก</option>
                </select>
              </label>
              <label>
                🔍 อาการ/ปัญหา
                <textarea rows={4} placeholder="เช่น เปิดไม่ติด, ช้า, จอฟ้า"></textarea>
              </label>
              <label>
                📅 วันที่สะดวกให้รับอุปกรณ์
                <input type="date" />
              </label>
              <button type="submit" className="button primary">🚀 ส่งคำขอซ่อม</button>
            </form>
            <div className="request-info">
              <div className="info-block">
                <h3>✨ บริการรับอุปกรณ์</h3>
                <p>ทีมช่างพร้อมรับอุปกรณ์ถึงบ้านทุกวันทำการ</p>
              </div>
              <div className="info-block">
                <h3>⚡ ติดตามงานได้ตลอด</h3>
                <p>สถานะคำขอและผลซ่อมแจ้งให้ทราบทันที</p>
              </div>
            </div>
          </div>
        </section>

        <section className="profile-section">
          <div className="section-header">
            <p className="eyebrow">👨‍💻 ผู้พัฒนาเว็บ</p>
            <h2>💎 ประวัติผู้สร้าง</h2>
          </div>
          <div className="profile-card">
            <div className="profile-avatar">SC</div>
            <div className="profile-details">
              <h3>🌟 นาย ศุภกิต ขวัญอยู่</h3>
              <p><strong>📚 ระดับ:</strong> ปวส 1/4</p>
              <p><strong>💪 ความเชี่ยวชาญ:</strong> เขียวโค้ด 💻</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
