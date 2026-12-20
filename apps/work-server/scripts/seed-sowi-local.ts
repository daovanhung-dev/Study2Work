import { PrismaClient } from "@prisma/client";

import { DATABASE_URL, DIRECT_DATABASE_URL } from "../src/utils/constants.js";
import { hashPassword } from "../src/core/security/password.js";

process.env.DATABASE_URL = DATABASE_URL;
process.env.DIRECT_DATABASE_URL = DIRECT_DATABASE_URL;

const STUDENT_EMAIL = "sowi.student.local@study2work.dev";
const STUDENT_PASSWORD = "SowiWork@2026";
const BUSINESS_EMAIL = "sowi.company.local@study2work.dev";
const BUSINESS_PASSWORD = "SowiCompany@2026";
const COMPANY_NAME = "Công ty Demo Sowi Local";

const jobs = [
  ["Frontend React Developer", "React, TypeScript, JavaScript, HTML, CSS"],
  ["Junior Full-stack Developer", "React, TypeScript, Node.js, Express, PostgreSQL"],
  ["TypeScript Web Developer", "TypeScript, React, REST API, Git"],
  ["Frontend Engineer", "React, JavaScript, responsive UI, testing"],
  ["React Developer Intern", "React, TypeScript, HTML, CSS, Git"],
  ["Node.js Backend Developer", "Node.js, Express, PostgreSQL, REST API"],
  ["Software Engineer (Web)", "TypeScript, React, Node.js, SQL"],
  ["Web Application Developer", "React, Node.js, PostgreSQL, Docker"],
  ["Junior API Developer", "Node.js, TypeScript, SQL, API design"],
  ["QA Automation Engineer", "TypeScript, Playwright, API testing, Git"],
  ["Data Tools Developer", "Python, SQL, PostgreSQL, REST API"],
  ["Cloud Application Developer", "TypeScript, Node.js, Docker, PostgreSQL"],
  ["UI Engineer", "React, TypeScript, accessibility, CSS"],
  ["Full-stack Internship", "React, JavaScript, Node.js, SQL"],
  ["Junior Software Developer", "TypeScript, JavaScript, PostgreSQL, Git"],
] as const;

function requireLocalConfirmation(): void {
  if (!process.argv.includes("--confirm-local")) {
    throw new Error("Từ chối seed: chạy lệnh với --confirm-local để xác nhận DB local.");
  }
}

function isLoopback(hostname: string): boolean {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

async function main(): Promise<void> {
  requireLocalConfirmation();
  const url = new URL(DATABASE_URL);
  if (!isLoopback(url.hostname) || decodeURIComponent(url.pathname.slice(1)) !== "s2w_work_local") {
    throw new Error("Từ chối seed: DATABASE_URL không trỏ tới PostgreSQL local s2w_work_local.");
  }

  const prisma = new PrismaClient();
  try {
    const targets = await prisma.$queryRaw<Array<{ database_name: string; schema_name: string }>>`
      SELECT current_database() AS database_name, current_schema() AS schema_name
    `;
    if (targets[0]?.database_name !== "s2w_work_local" || targets[0]?.schema_name !== "public") {
      throw new Error("Từ chối seed: database/schema hiện tại không phải s2w_work_local/public.");
    }

    const business = await prisma.doanhNghiep.upsert({
      where: { email: BUSINESS_EMAIL },
      create: {
        hoten: COMPANY_NAME,
        email: BUSINESS_EMAIL,
        matkhau: await hashPassword(BUSINESS_PASSWORD),
        diachi: "Đà Nẵng, Việt Nam",
        sodienthoai: "0905000150",
      },
      update: { hoten: COMPANY_NAME, matkhau: await hashPassword(BUSINESS_PASSWORD) },
    });

    const student = await prisma.sinhVien.upsert({
      where: { email: STUDENT_EMAIL },
      create: {
        hoten: "Sinh viên Demo Sowi",
        email: STUDENT_EMAIL,
        matkhau: await hashPassword(STUDENT_PASSWORD),
        chuyennganh: "Công nghệ thông tin",
      },
      update: {
        hoten: "Sinh viên Demo Sowi",
        matkhau: await hashPassword(STUDENT_PASSWORD),
        chuyennganh: "Công nghệ thông tin",
      },
    });

    await prisma.cv.upsert({
      where: { sinhvien_id: student.id },
      create: {
        sinhvien_id: student.id,
        hoten: "Sinh viên Demo Sowi",
        email: STUDENT_EMAIL,
        sdt: "0905000151",
        diachi: "Đà Nẵng, Việt Nam",
        vitri: "Junior Full-stack Developer",
        nganh: "Công nghệ thông tin",
        muctieunghiep: "Phát triển ứng dụng web an toàn, dễ dùng bằng React, TypeScript và Node.js.",
        hocvan: "Sinh viên năm cuối ngành Công nghệ thông tin; GPA 3.4/4.0.",
        kinhnghiem: "6 tháng thực tập phát triển giao diện; có dự án API Node.js và PostgreSQL.",
        kynang: "React, TypeScript, JavaScript, Node.js, Express, PostgreSQL, REST API, Git, Docker cơ bản",
        ngoaingu: "Tiếng Anh B2",
        chungchi: "AWS Cloud Practitioner (đang học)",
        duan: "Study Planner: React, TypeScript, Node.js, Express, PostgreSQL; đăng nhập JWT và REST API.",
        giaithuong: "Top 5 đồ án tốt nghiệp cấp khoa",
        hoatdong: "Thành viên CLB Công nghệ; hỗ trợ workshop lập trình web.",
        social: { github: "https://github.com/sowi-student-local" },
        portfolio: "https://portfolio.study2work.dev/sowi-student-local",
        luongmongmuon: "12-16 triệu VNĐ/tháng",
      },
      update: {
        vitri: "Junior Full-stack Developer",
        nganh: "Công nghệ thông tin",
        muctieunghiep: "Phát triển ứng dụng web an toàn, dễ dùng bằng React, TypeScript và Node.js.",
        hocvan: "Sinh viên năm cuối ngành Công nghệ thông tin; GPA 3.4/4.0.",
        kinhnghiem: "6 tháng thực tập phát triển giao diện; có dự án API Node.js và PostgreSQL.",
        kynang: "React, TypeScript, JavaScript, Node.js, Express, PostgreSQL, REST API, Git, Docker cơ bản",
        ngoaingu: "Tiếng Anh B2",
        duan: "Study Planner: React, TypeScript, Node.js, Express, PostgreSQL; đăng nhập JWT và REST API.",
      },
    });

    for (const [index, [title, skills]] of jobs.entries()) {
      const existing = await prisma.jD.findFirst({
        where: { doanhnghiep_id: business.id, ten_vi_tri: title },
      });
      const data = {
        ten_vi_tri: title,
        phong_ban: "Sản phẩm & Kỹ thuật",
        cap_bac: index === 4 || index === 13 ? "Intern" : "Junior",
        bao_cao_cho: "Engineering Manager",
        nhiem_vu: `Phát triển, kiểm thử và cải thiện sản phẩm web cho vị trí ${title}.`,
        trinh_do: "Cao đẳng/Đại học CNTT hoặc dự án tương đương",
        kinh_nghiem: "0-2 năm; chấp nhận dự án cá nhân hoặc thực tập",
        ky_nang: skills,
        ky_nang_mem: "Giao tiếp, làm việc nhóm, tự học và quản lý thời gian",
        uu_tien: "Có GitHub, portfolio hoặc dự án web đã triển khai",
        muc_luong: "12-22 triệu VNĐ/tháng",
        phuc_loi: "Đào tạo chuyên môn, bảo hiểm và ngày nghỉ theo quy định",
        moi_truong: "Nhóm sản phẩm nhỏ, review code và mentoring",
        dia_diem: "Đà Nẵng hoặc làm việc hybrid",
        thoi_gian: "Toàn thời gian",
        han_nop: "31/12/2027",
        cach_ung_tuyen: "Gửi CV qua Study2Work",
        mo_ta: `Cơ hội thực hành kỹ năng ${skills} trong sản phẩm web thực tế.`,
        ten_cong_ty: COMPANY_NAME,
        nganh: "Công nghệ thông tin",
        doanhnghiep_id: business.id,
      };
      if (existing) await prisma.jD.update({ where: { id: existing.id }, data });
      else await prisma.jD.create({ data });
    }

    console.log(`Seed hoàn tất trong ${targets[0].database_name}/${targets[0].schema_name}.`);
    console.log(`Work student: ${STUDENT_EMAIL}`);
    console.log(`CV: 1; JD của ${COMPANY_NAME}: ${jobs.length}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(message.replace(/postgres(?:ql)?:\/\/\S+/gi, "[redacted-database-url]"));
  process.exitCode = 1;
});
