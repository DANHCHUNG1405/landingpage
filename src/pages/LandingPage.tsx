import { useEffect, useState } from "react";
import { getOnlineCourseById } from "../service/api";

export default function LandingPage() {
  const [course, setCourse] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getOnlineCourseById(27)
      .then((data) => setCourse(data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p style={{ color: "red" }}>❌ {error}</p>;
  if (!course) return <p>⏳ Loading...</p>;

  return (
    <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <hr />

      {course.sections?.map((sec: any) => (
        <SectionRenderer key={sec.id} section={sec} />
      ))}
    </div>
  );
}

/**
 * 🎨 Component hiển thị từng loại section
 */
function SectionRenderer({ section }: { section: any }) {
  const { type, title, description, props } = section;
  const content = props?.content || {};

  return (
    <div style={{ marginBottom: 40 }}>
      <h2>
        [{type.toUpperCase()}] {title}
      </h2>
      <p>{description}</p>

      {type === "video" && (
        <video
          controls
          width="480"
          src={content.videoUrl}
          style={{ borderRadius: 8 }}
        />
      )}

      {type === "text" && <p>{content.content}</p>}

      {type === "quiz" && (
        <div>
          <p>
            ⏱ Thời gian: {content.timeLimit}s — Yêu cầu đạt:{" "}
            {content.passingScore}%
          </p>
          {content.questions?.map((q: any, qi: number) => (
            <div key={qi} style={{ marginBottom: 10 }}>
              <strong>
                Câu {qi + 1}: {q.question}
              </strong>
              <ul>
                {q.answers?.map((a: any, ai: number) => (
                  <li
                    key={ai}
                    style={{
                      color: a.isCorrect ? "green" : "inherit",
                      fontWeight: a.isCorrect ? "bold" : "normal",
                    }}
                  >
                    {a.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {type === "assignment" && (
        <div>
          <p>🎯 {content.instructions}</p>
          <p>Tối đa: {content.maxScore} điểm</p>
          <p>Hình thức nộp: {content.submissionType}</p>
        </div>
      )}

      {type === "course_info" && (
        <ul>
          <li>Trình độ: {content.level}</li>
          <li>Thời lượng: {content.duration}</li>
          {content.features?.map((f: string, i: number) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      )}

      {type === "course_intro" && (
        <div>
          <p>{content.introText}</p>
          {content.videoUrl && (
            <video controls width="480" src={content.videoUrl} />
          )}
          <ul>
            {content.whatYouWillLearn?.map((l: string, i: number) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </div>
      )}

      {type === "instructor" && (
        <div>
          <img
            src={content.avatar}
            alt={content.name}
            width="100"
            style={{ borderRadius: "50%" }}
          />
          <p>
            👨‍🏫 {content.name} — {content.instructorTitle}
          </p>
          <p>{content.bio}</p>
          <p>Kinh nghiệm: {content.experience}</p>
        </div>
      )}

      {type === "testimonials" && (
        <div>
          {content.testimonials?.map((t: any, i: number) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <img
                src={t.avatar}
                alt={t.name}
                width="60"
                style={{ borderRadius: "50%" }}
              />
              <p>
                ⭐ {t.rating}/5 — <strong>{t.name}</strong>: {t.comment}
              </p>
            </div>
          ))}
        </div>
      )}

      {type === "pricing" && (
        <div>
          {content.plans?.map((plan: any, i: number) => (
            <div
              key={i}
              style={{
                border: "1px solid #ccc",
                padding: 10,
                borderRadius: 8,
                marginBottom: 10,
              }}
            >
              <h4>{plan.name}</h4>
              <p>
                💰 {plan.price.toLocaleString()}đ — {plan.description}
              </p>
              <ul>
                {plan.features?.map((f: string, fi: number) => (
                  <li key={fi}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {type === "faq" && (
        <div>
          {content.faqs?.map((f: any, i: number) => (
            <details key={i}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      )}

      {type === "contact" && (
        <div>
          <p>📧 {content.email}</p>
          <p>📞 {content.phone}</p>
          <p>🏠 {content.address}</p>
          <ul>
            {content.socialLinks?.map((s: any, i: number) => (
              <li key={i}>
                {s.platform}: {s.url}
              </li>
            ))}
          </ul>
        </div>
      )}

      {type === "gallery" && (
        <div style={{ display: "flex", gap: 10 }}>
          {content.images?.map((img: any, i: number) => (
            <img
              key={i}
              src={img.url}
              alt={`img-${i}`}
              width="200"
              style={{ borderRadius: 8 }}
            />
          ))}
        </div>
      )}

      {type === "registration_form" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert(content.successMessage || "Đăng ký thành công!");
          }}
        >
          {content.fields?.map((field: any, i: number) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <label>{field.label}</label>
              {field.type === "text" && <input type="text" required={field.required} />}
              {field.type === "select" && (
                <select>
                  {field.options?.map((opt: any, oi: number) => (
                    <option key={oi} value={opt.value}>
                      {opt.value}
                    </option>
                  ))}
                </select>
              )}
            </div>
          ))}
          <button type="submit">{content.submitButtonText || "Gửi"}</button>
        </form>
      )}

      {type === "roadmap" && (
        <ol>
          {content.milestones?.map((m: any, i: number) => (
            <li key={i}>
              <strong>{m.year} - {m.title}</strong>: {m.description}
            </li>
          ))}
        </ol>
      )}

      {type === "features" && (
        <div>
          {content.features?.map((f: any, i: number) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <h4>{f.title}</h4>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
