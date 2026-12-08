import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { BenefitsAndAudience } from './components/BenefitsAndAudience';
import { ContactAndShare } from './components/ContactAndShare';
import { CourseModal } from './components/CourseModal';
import { Courses } from './components/Courses';
import { EnquiryForm } from './components/EnquiryForm';
import { Faq } from './components/Faq';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LearningJourney } from './components/LearningJourney';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { Syllabus } from './components/Syllabus';
import { Toast } from './components/Toast';
import { BUSINESS_INFO, COURSES } from './data/siteData';
import { getCourseShareUrl, getSiteUrl, shareOrCopy } from './utils/links';

export function App() {
  const [selectedCourseModal, setSelectedCourseModal] = useState(null);
  const [preselectedEnquiryCourse, setPreselectedEnquiryCourse] = useState('');
  const [highlightedCourseSlug, setHighlightedCourseSlug] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (!toast.message) return;
    const timer = setTimeout(() => setToast({ message: '', type: 'success' }), 4200);
    return () => clearTimeout(timer);
  }, [toast.message]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const courseSlug = params.get('course');
    if (courseSlug) {
      const matched = COURSES.find((c) => c.slug === courseSlug.toLowerCase());
      if (matched) {
        setHighlightedCourseSlug(matched.slug);
        setPreselectedEnquiryCourse(matched.title);
        const cardEl = document.getElementById(`course-${matched.slug}`);
        if (cardEl) {
          setTimeout(() => cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
        }
      }
    }
  }, []);

  const handleShareSite = async () => {
    const siteUrl = getSiteUrl();
    const result = await shareOrCopy({
      title: `${BUSINESS_INFO.name} — ${BUSINESS_INFO.tagline}`,
      text: 'Learn Essential E-Sevai Digital Services with practical online and offline training at Pravi E-Seva Center, Sivagiri.',
      url: siteUrl,
    });
    if (result === 'shared') {
      showToast('Share dialog opened for website!', 'success');
    } else if (result === 'copied') {
      showToast('Website link copied to clipboard!', 'success');
    } else if (result === 'cancelled') {
      showToast('Sharing cancelled.', 'info');
    } else {
      showToast('Unable to share or copy link automatically.', 'error');
    }
  };

  const handleCopySiteLink = async () => {
    const siteUrl = getSiteUrl();
    const result = await shareOrCopy({
      title: BUSINESS_INFO.name,
      text: BUSINESS_INFO.tagline,
      url: siteUrl,
      forceCopy: true,
    });
    if (result === 'copied') {
      showToast('Website link copied to clipboard!', 'success');
    } else {
      showToast('Could not copy link automatically. Please copy from address bar.', 'error');
    }
  };

  const handleShareCourse = async (course) => {
    const courseUrl = getCourseShareUrl(course.slug);
    const result = await shareOrCopy({
      title: `${course.title} (${course.fee}) — ${BUSINESS_INFO.name}`,
      text: `${course.title} at ${BUSINESS_INFO.name} (Fee: ${course.fee}). Online & offline E-Sevai training.`,
      url: courseUrl,
    });
    if (result === 'shared') {
      showToast(`Share dialog opened for ${course.title}!`, 'success');
    } else if (result === 'copied') {
      showToast(`${course.title} link copied to clipboard!`, 'success');
    } else if (result === 'cancelled') {
      showToast('Course sharing cancelled.', 'info');
    } else {
      showToast(`Unable to share ${course.title} link automatically.`, 'error');
    }
  };

  const handleSelectForEnquiry = (courseTitle) => {
    setPreselectedEnquiryCourse(courseTitle);
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-indigo-700 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-xl"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <Navbar
        onEnrolClick={() => setPreselectedEnquiryCourse('')}
        onShareSite={handleShareSite}
      />

      <main id="main-content">
        <Hero />
        <About />
        <Courses
          highlightedCourseSlug={highlightedCourseSlug}
          onViewCourse={(course) => setSelectedCourseModal(course)}
          onShareCourse={handleShareCourse}
        />
        <Syllabus />
        <LearningJourney />
        <BenefitsAndAudience />
        <EnquiryForm
          preselectedCourse={preselectedEnquiryCourse}
          onNotify={showToast}
        />
        <Faq />
        <ContactAndShare
          onShareSite={handleShareSite}
          onCopySiteLink={handleCopySiteLink}
          onShareCourse={handleShareCourse}
        />
      </main>

      <Footer onViewCourse={(course) => setSelectedCourseModal(course)} />

      <FloatingWhatsApp />

      <CourseModal
        course={selectedCourseModal}
        onClose={() => setSelectedCourseModal(null)}
        onSelectForEnquiry={handleSelectForEnquiry}
        onShareCourse={handleShareCourse}
      />

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </div>
  );
}

export default App;
