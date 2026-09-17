import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Download, Award, TrendingUp, ThumbsUp, Send, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DEEPAK_RESUME } from '../data/resumeData';
import { sound } from '../utils/audio';
import { UserRole } from '../types';

interface ShortlistOptimizerProps {
  currentRole: UserRole;
}

interface ReviewComment {
  id: string;
  author: string;
  role: string;
  comment: string;
  timestamp: string;
  approved: boolean;
}

export const ShortlistOptimizer: React.FC<ShortlistOptimizerProps> = ({ currentRole }) => {
  const [selectedTargetTrack, setSelectedTargetTrack] = useState<'ai_ml' | 'fullstack' | 'iot_robotics'>('ai_ml');
  const [newComment, setNewComment] = useState('');
  const [isApproved, setIsApproved] = useState(true);
  const [comments, setComments] = useState<ReviewComment[]>([
    {
      id: '1',
      author: 'Lead Technical Architect',
      role: 'Project Management Team',
      comment:
        'Deepak brings a rare combination of physical mechanical engineering rigor (Toyota Boshoku) with verified deep learning and edge IoT implementations. Outstanding technical baseline.',
      timestamp: 'Today at 09:30 AM',
      approved: true,
    },
    {
      id: '2',
      author: 'Senior Engineering Manager',
      role: 'Hiring Committee',
      comment:
        'The IoT Healthcare Surveillance Platform and Breast Cancer Classifier demonstrate full-lifecycle ML mastery. Shortlisted for Round 2 Technical Deep Dive.',
      timestamp: 'Today at 10:15 AM',
      approved: true,
    },
  ]);

  const tracks = {
    ai_ml: {
      title: 'AI / Machine Learning Engineer',
      matchScore: 97,
      strengths: [
        'End-to-end binary classification pipeline with 97.8% diagnostic accuracy',
        'Edge AI quantization with TensorFlow Lite on Raspberry Pi',
        'NPTEL Large Language Models (LLMs) certified foundation',
        'High-dimensional exploratory data analysis with Pandas, NumPy & Matplotlib',
      ],
      recommendations: [
        'Emphasize model inference latency metrics (<250ms) in executive summary',
        'Highlight hyperparameter optimization and cross-validation rigor',
      ],
    },
    fullstack: {
      title: 'Full-Stack Software Engineer',
      matchScore: 95,
      strengths: [
        'Robust Python DOM automation engine with atomic backups and error handling',
        'React 19 + TypeScript + modern component architectures',
        'RESTful API integration with offline caching and Web Crypto AES-GCM',
        'MongoDB and SQL structured data schema modeling',
      ],
      recommendations: [
        'Showcase the Python Script Studio interactive dry-run test suite',
        'Highlight offline synchronization & cryptographic client-side storage',
      ],
    },
    iot_robotics: {
      title: 'IoT & Autonomous Systems Architect',
      matchScore: 99,
      strengths: [
        'Physical robotics pill-delivery actuator integration with cloud telemetry',
        'Continuous multi-vital telemetry processing with real-time alerting',
        'Practical factory-floor process optimization at Toyota Boshoku Automotive',
        'Direct hardware-to-cloud communications over secure channels',
      ],
      recommendations: [
        'Position the interdisciplinary advantage (Mechanical Diploma + CS BE)',
        'Demonstrate edge failover mechanisms during internet outage',
      ],
    },
  };

  const currentTrack = tracks[selectedTargetTrack];

  const handleApprove = () => {
    sound.playSuccess();
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#8b7bff', '#22c55e', '#38bdf8', '#f59e0b'],
      });
    } catch {}
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    sound.playClick();
    const review: ReviewComment = {
      id: Date.now().toString(),
      author: currentRole === 'admin' ? 'Deepak DS (Candidate)' : currentRole === 'project_manager' ? 'PM Reviewer' : 'Recruiter',
      role: currentRole === 'project_manager' ? 'Project Management Reviewer' : 'Reviewer',
      comment: newComment.trim(),
      timestamp: 'Just now',
      approved: isApproved,
    };
    setComments((prev) => [review, ...prev]);
    setNewComment('');
    if (isApproved) {
      handleApprove();
    }
  };

  return (
    <section id="shortlist" className="py-16 sm:py-24 bg-[#050608] border-b border-white/10 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-emerald-400 uppercase font-bold mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Project Management Team · Candidate Shortlist Review</span>
            </div>
            <h2
              className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              COMPANY SHORTLIST IMPROVISER
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleApprove}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all"
            >
              <ThumbsUp className="w-4 h-4" />
              <span>Sign-Off & Approve Shortlist</span>
            </button>
          </div>
        </div>

        {/* Target Track Switcher */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {(['ai_ml', 'fullstack', 'iot_robotics'] as const).map((trackKey) => {
            const trk = tracks[trackKey];
            const isSelected = selectedTargetTrack === trackKey;
            return (
              <button
                key={trackKey}
                onClick={() => {
                  sound.playClick();
                  setSelectedTargetTrack(trackKey);
                }}
                className={`p-5 rounded-2xl border transition-all text-left cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#121626] border-[#8b7bff] shadow-[0_0_25px_rgba(139,123,255,0.3)]'
                    : 'bg-[#080b12] border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-white/50 mb-1">
                    <span>Hiring Committee Track</span>
                    <span className="text-emerald-400 font-bold">{trk.matchScore}% Match</span>
                  </div>
                  <div className="text-base font-bold text-white font-sans">{trk.title}</div>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full mt-4 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#8b7bff] to-emerald-400 h-full rounded-full"
                    style={{ width: `${trk.matchScore}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Shortlist Evaluation Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Left Column: Strengths & Recommendations */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-2xl bg-[#0b0e18] border border-white/10">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#8b7bff]" />
                <span>Resume Key Competitive Advantages</span>
              </h3>
              <div className="space-y-2.5">
                {currentTrack.strengths.map((st, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{st}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#0b0e18] border border-white/10">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-amber-400" />
                <span>Project Management Recommendations for Maximum Offer Shortlist</span>
              </h3>
              <div className="space-y-2.5">
                {currentTrack.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-white/80">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: PM Rubric Scores */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#0b0e18] border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-6">
                <span className="text-xs font-mono text-white/50 uppercase tracking-wider">Candidate Scorecard</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-950/60 text-emerald-400 border border-emerald-500/40">
                  READY FOR INTERVIEW
                </span>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div>
                  <div className="flex justify-between text-white/80 mb-1">
                    <span>Technical Architecture Rigor</span>
                    <span className="font-bold text-[#8b7bff]">9.8 / 10</span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#8b7bff] h-full w-[98%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-white/80 mb-1">
                    <span>Execution Velocity & Agility</span>
                    <span className="font-bold text-emerald-400">9.6 / 10</span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-400 h-full w-[96%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-white/80 mb-1">
                    <span>Cross-Disciplinary Versatility</span>
                    <span className="font-bold text-amber-400">9.9 / 10</span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full w-[99%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-white/80 mb-1">
                    <span>Communication & Leadership</span>
                    <span className="font-bold text-sky-400">9.4 / 10</span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-sky-400 h-full w-[94%]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/5 mt-6">
              <div className="text-xs font-mono text-white/50 mb-1">Final PM Recommendation:</div>
              <div className="text-xs font-sans text-white/90 font-medium">
                "Shortlist Deepak DS immediately for technical interview loops. Strong problem-solving instincts, verified ML implementations, and proven production floor ownership."
              </div>
            </div>
          </div>
        </div>

        {/* Real-Time PM Review Notes & Collaboration Feed */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0b0e18] border border-white/10">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#8b7bff]" />
              <h3 className="text-base font-bold text-white font-sans">
                Review Notes & Committee Consensus (Audit Log)
              </h3>
            </div>
            <span className="text-xs font-mono text-white/40">{comments.length} Logged Entries</span>
          </div>

          {/* New Review Form */}
          <form onSubmit={handleAddComment} className="mb-6 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Add project management evaluation note or interview feedback..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs font-mono text-white placeholder:text-white/40 focus:border-[#8b7bff] outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#8b7bff] hover:bg-[#7a68ff] text-black font-mono font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Post Sign-off</span>
            </button>
          </form>

          {/* Review Feed */}
          <div className="space-y-3 max-h-[320px] overflow-y-auto">
            {comments.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-start justify-between gap-3 text-xs font-mono"
              >
                <div>
                  <div className="flex items-center gap-2 text-white/60 mb-1">
                    <span className="text-white font-bold">{c.author}</span>
                    <span>•</span>
                    <span className="text-[#8b7bff]">{c.role}</span>
                    <span>•</span>
                    <span className="text-white/40">{c.timestamp}</span>
                  </div>
                  <p className="text-white/80 font-sans text-xs leading-relaxed">{c.comment}</p>
                </div>
                {c.approved && (
                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-500/30 whitespace-nowrap self-start">
                    Approved
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
