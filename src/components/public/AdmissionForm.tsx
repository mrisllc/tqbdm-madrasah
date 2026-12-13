import React, { useState } from 'react';
import { Upload, AlertCircle, FileCheck2 } from 'lucide-react';
import {
  AdmissionApplication,
  AdmissionCircular,
  Language
} from '../../types';
import { admissionClassOptions } from '../../data/institutionalData';
import {
  generateSequentialTrackingId,
  isDuplicateBirthReg,
  validatePhotoFile,
  validateBirthCertFile
} from '../../services/admissionService';
import { getAdmissionStrings } from '../../i18n/admissionStrings';

interface AdmissionFormProps {
  lang: Language;
  circular: AdmissionCircular;
  applications: AdmissionApplication[];
  onSubmitSuccess: (app: AdmissionApplication) => void;
}

export const AdmissionForm: React.FC<AdmissionFormProps> = ({
  lang,
  circular,
  applications,
  onSubmitSuccess
}) => {
  const s = getAdmissionStrings(lang);

  const [studentNameBn, setStudentNameBn] = useState('');
  const [studentNameEn, setStudentNameEn] = useState('');
  const [dob, setDob] = useState('');
  const [birthRegNo, setBirthRegNo] = useState('');
  const [gender, setGender] = useState<'Female' | 'Male'>('Female');
  const [bloodGroup, setBloodGroup] = useState('B+');
  const [className, setClassName] = useState(circular.allowedClasses[0] || 'Class 6');
  const [groupName, setGroupName] = useState<'General' | 'Science' | 'Not Applicable'>('Not Applicable');
  const [previousSchool, setPreviousSchool] = useState('');
  const [previousRollGpa, setPreviousRollGpa] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [fatherNid, setFatherNid] = useState('');
  const [motherName, setMotherName] = useState('');
  const [motherNid, setMotherNid] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [permanentAddress, setPermanentAddress] = useState('');

  const [photoName, setPhotoName] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState('');
  const [birthCertName, setBirthCertName] = useState('');
  const [birthCertDataUrl, setBirthCertDataUrl] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await validatePhotoFile(file, lang);
    if (!res.valid) {
      setFormError(res.error || 'Invalid photo');
      e.target.value = '';
      setPhotoName('');
      setPhotoDataUrl('');
      return;
    }
    setPhotoName(file.name);
    setPhotoDataUrl(res.dataUrl || '');
  };

  const handleCertChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await validateBirthCertFile(file, lang);
    if (!res.valid) {
      setFormError(res.error || 'Invalid document');
      e.target.value = '';
      setBirthCertName('');
      setBirthCertDataUrl('');
      return;
    }
    setBirthCertName(file.name);
    setBirthCertDataUrl(res.dataUrl || '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanReg = birthRegNo.replace(/\s+/g, '');
    if (!/^\d{17}$/.test(cleanReg)) {
      setFormError(s.errBirthRegDigits);
      return;
    }
    if (isDuplicateBirthReg(applications, cleanReg, circular.academicYear)) {
      setFormError(s.errDuplicateBirthReg);
      return;
    }
    if (!photoDataUrl) {
      setFormError(s.errPhotoRequired);
      return;
    }

    const trackingId = generateSequentialTrackingId(applications, circular.academicYear);
    const newApp: AdmissionApplication = {
      id: `adm_${Date.now()}`,
      trackingId,
      academicYear: circular.academicYear,
      className,
      groupName: className === 'Class 9' ? (groupName === 'Not Applicable' ? 'General' : groupName) : 'Not Applicable',
      studentNameBn: studentNameBn.trim(),
      studentNameEn: studentNameEn.trim(),
      dob,
      birthRegNo: cleanReg,
      gender,
      bloodGroup,
      previousSchool: previousSchool.trim(),
      previousRollGpa: previousRollGpa.trim(),
      fatherName: fatherName.trim(),
      fatherNid: fatherNid.trim(),
      motherName: motherName.trim(),
      motherNid: motherNid.trim(),
      phone: phone.trim(),
      address: address.trim(),
      permanentAddress: (permanentAddress || address).trim(),
      photoName,
      photoDataUrl,
      birthCertName,
      birthCertDataUrl,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    onSubmitSuccess(newApp);
  };

  const allowedClassMeta = admissionClassOptions.filter((c) =>
    circular.allowedClasses.includes(c.value)
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {formError && (
        <div className="p-3 bg-rose-50 border border-rose-300 rounded-lg text-xs font-semibold text-rose-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      {/* 1. Student Info */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#0F5132] border-b border-slate-200 pb-1.5">
          {s.secStudentInfo}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            value={studentNameBn}
            onChange={(e) => setStudentNameBn(e.target.value)}
            placeholder={s.studentNameBn}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            required
            value={studentNameEn}
            onChange={(e) => setStudentNameEn(e.target.value)}
            placeholder={s.studentNameEn}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{s.dobLabel}</label>
            <input
              type="date"
              required
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{s.birthRegLabel}</label>
            <input
              type="text"
              required
              maxLength={17}
              value={birthRegNo}
              onChange={(e) => setBirthRegNo(e.target.value)}
              placeholder="20142212456001234"
              className="w-full px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
            />
          </div>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value as 'Female' | 'Male')}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
          >
            <option value="Female">{s.genderFemale}</option>
            <option value="Male">{s.genderMale}</option>
          </select>
          <select
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
            className="px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg bg-white"
          >
            {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
              <option key={bg} value={bg}>{s.bloodGroupLabel}: {bg}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. Academic Info */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#0F5132] border-b border-slate-200 pb-1.5">
          {s.secAcademicInfo}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <select
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
          >
            {allowedClassMeta.map((c) => (
              <option key={c.value} value={c.value}>
                {lang === 'bn' ? c.labelBn : c.labelEn}
              </option>
            ))}
          </select>
          <select
            value={className === 'Class 9' ? (groupName === 'Not Applicable' ? 'General' : groupName) : 'Not Applicable'}
            onChange={(e) => setGroupName(e.target.value as 'General' | 'Science' | 'Not Applicable')}
            disabled={className !== 'Class 9'}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white disabled:bg-slate-100"
          >
            {className === 'Class 9' ? (
              <>
                <option value="General">{s.groupGeneral}</option>
                <option value="Science">{s.groupScience}</option>
              </>
            ) : (
              <option value="Not Applicable">{s.groupNA}</option>
            )}
          </select>
          <input
            type="text"
            value={previousSchool}
            onChange={(e) => setPreviousSchool(e.target.value)}
            placeholder={s.prevSchoolLabel}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            value={previousRollGpa}
            onChange={(e) => setPreviousRollGpa(e.target.value)}
            placeholder={s.prevRollGpaLabel}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
        </div>
      </div>

      {/* 3. Guardian Info */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#0F5132] border-b border-slate-200 pb-1.5">
          {s.secGuardianInfo}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            value={fatherName}
            onChange={(e) => setFatherName(e.target.value)}
            placeholder={s.fatherNameLabel}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            value={fatherNid}
            onChange={(e) => setFatherNid(e.target.value)}
            placeholder={s.fatherNidLabel}
            className="px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            required
            value={motherName}
            onChange={(e) => setMotherName(e.target.value)}
            placeholder={s.motherNameLabel}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            value={motherNid}
            onChange={(e) => setMotherNid(e.target.value)}
            placeholder={s.motherNidLabel}
            className="px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={s.phoneLabel}
            className="px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg sm:col-span-2"
          />
          <textarea
            rows={2}
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={s.presentAddrLabel}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
          <textarea
            rows={2}
            required
            value={permanentAddress}
            onChange={(e) => setPermanentAddress(e.target.value)}
            placeholder={s.permanentAddrLabel}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
        </div>
      </div>

      {/* 4. Documents Upload */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#0F5132] border-b border-slate-200 pb-1.5">
          {s.secDocuments}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="p-4 border border-dashed border-slate-300 rounded-xl bg-slate-50 hover:border-[#0F5132] cursor-pointer block space-y-1">
            <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              <Upload className="w-4 h-4 text-[#0F5132]" />
              <span>{s.photoUploadLabel}</span>
            </span>
            <input type="file" accept=".jpg,.jpeg,.png" onChange={handlePhotoChange} className="text-xs w-full mt-2" />
            {photoName && (
              <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                <FileCheck2 className="w-3.5 h-3.5" /> {photoName}
              </span>
            )}
          </label>

          <label className="p-4 border border-dashed border-slate-300 rounded-xl bg-slate-50 hover:border-[#0F5132] cursor-pointer block space-y-1">
            <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              <Upload className="w-4 h-4 text-[#0F5132]" />
              <span>{s.birthCertUploadLabel}</span>
            </span>
            <input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={handleCertChange} className="text-xs w-full mt-2" />
            {birthCertName && (
              <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                <FileCheck2 className="w-3.5 h-3.5" /> {birthCertName}
              </span>
            )}
          </label>
        </div>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg shadow-sm cursor-pointer"
      >
        {s.submitBtn}
      </button>
    </form>
  );
};
