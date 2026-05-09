import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../../redux/slices/authSlice';
import { toast } from 'react-toastify';
import { Zap } from 'lucide-react';

const RegisterPage = () => {
  const [sp] = useSearchParams();
  const [role, setRole] = useState(sp.get('role') || 'employee');
  const [form, setForm] = useState({ fullName:'',email:'',mobile:'',password:'',confirmPassword:'',companyName:'',companyWebsite:'',companyDescription:'',companyLocation:'',currentAddress:'',dateOfBirth:'',skills:'',interestDomains:'' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(s => s.auth);

  useEffect(() => { if (error) { toast.error(error); dispatch(clearError()); } }, [error]);

  const hc = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    const r = await dispatch(registerUser({ role, data: form }));
    if (!r.error) { toast.success('Account created!'); navigate('/' + role + '/dashboard'); }
  };

  const ic = "w-full px-3 py-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm";
  const lc = "block text-sm font-medium text-gray-300 mb-1.5";

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4"><Zap className="w-8 h-8 text-blue-400"/><span className="text-2xl font-bold text-white">TalentAI</span></div>
          <h1 className="text-2xl font-bold text-white">Create Account</h1>
        </div>
        <div className="bg-gray-800 rounded-2xl border border-gray-700 p-8">
          <div className="flex bg-gray-700 rounded-lg p-1 mb-6">
            {['employee','employer'].map(r => (
              <button key={r} onClick={() => setRole(r)} className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${role===r?'bg-blue-600 text-white':'text-gray-400 hover:text-white'}`}>
                {r==='employee'?'👤 Job Seeker':'🏢 Employer'}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2"><label className={lc}>Full Name *</label><input name="fullName" value={form.fullName} onChange={hc} className={ic} placeholder="John Smith" required /></div>
              <div><label className={lc}>Email *</label><input name="email" type="email" value={form.email} onChange={hc} className={ic} placeholder="john@example.com" required /></div>
              <div><label className={lc}>Mobile *</label><input name="mobile" value={form.mobile} onChange={hc} className={ic} placeholder="+1234567890" required /></div>
              <div><label className={lc}>Password *</label><input name="password" type="password" value={form.password} onChange={hc} className={ic} placeholder="••••••••" required minLength={6} /></div>
              <div><label className={lc}>Confirm Password *</label><input name="confirmPassword" type="password" value={form.confirmPassword} onChange={hc} className={ic} placeholder="••••••••" required /></div>
            </div>
            {role === 'employer' && (
              <div className="space-y-4 pt-2 border-t border-gray-700">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Company Details</p>
                <div><label className={lc}>Company Name *</label><input name="companyName" value={form.companyName} onChange={hc} className={ic} placeholder="TechCorp Inc." required /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className={lc}>Website</label><input name="companyWebsite" value={form.companyWebsite} onChange={hc} className={ic} placeholder="https://..." /></div>
                  <div><label className={lc}>Location</label><input name="companyLocation" value={form.companyLocation} onChange={hc} className={ic} placeholder="City, Country" /></div>
                </div>
                <div><label className={lc}>Description</label><textarea name="companyDescription" value={form.companyDescription} onChange={hc} className={ic} rows={3} placeholder="About your company..." /></div>
              </div>
            )}
            {role === 'employee' && (
              <div className="space-y-4 pt-2 border-t border-gray-700">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Profile Details</p>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className={lc}>Date of Birth</label><input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={hc} className={ic} /></div>
                  <div><label className={lc}>Current Address</label><input name="currentAddress" value={form.currentAddress} onChange={hc} className={ic} placeholder="City, Country" /></div>
                </div>
                <div><label className={lc}>Skills (comma-separated)</label><input name="skills" value={form.skills} onChange={hc} className={ic} placeholder="React, Node.js, Python..." /></div>
                <div><label className={lc}>Interest Domains</label><input name="interestDomains" value={form.interestDomains} onChange={hc} className={ic} placeholder="Web Dev, AI, DevOps..." /></div>
              </div>
            )}
            <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-sm disabled:opacity-60 flex items-center justify-center gap-2 mt-2">
              {loading?<><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Creating...</>:'Create Account'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-400 mt-5">Already have an account? <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">Sign In</Link></p>
        </div>
      </div>
    </div>
  );
};
export default RegisterPage;
