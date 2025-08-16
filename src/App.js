import React, { useState } from 'react';

const App = () => {
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [ageYears, setAgeYears] = useState('');
  const [gender, setGender] = useState(''); // 'male' or 'female'
  const [kidneyStage, setKidneyStage] = useState(''); // 'pre-dialysis' or 'on-dialysis'

  const [recommendedProtein, setRecommendedProtein] = useState(null);
  const [recommendedCalories, setRecommendedCalories] = useState(null);
  const [idealBodyWeight, setIdealBodyWeight] = useState(null);
  const [error, setError] = useState('');

  const calculateDiet = () => {
    setError(''); // Clear previous errors

    const height = parseFloat(heightCm);
    const weight = parseFloat(weightKg);
    const age = parseInt(ageYears);

    if (isNaN(height) || isNaN(weight) || isNaN(age) || height <= 0 || weight <= 0 || age <= 0) {
      setError('กรุณาใส่ข้อมูลส่วนสูง น้ำหนัก และอายุให้ถูกต้อง (ต้องเป็นตัวเลขและมากกว่า 0)');
      return;
    }
    if (!gender) {
      setError('กรุณาเลือกเพศ');
      return;
    }
    if (!kidneyStage) {
      setError('กรุณาเลือกระยะโรคไต');
      return;
    }

    // 1. Calculate Ideal Body Weight (IBW) in kg
    // For heights less than or equal to 152.4 cm (60 inches), the standard formula might need adjustment,
    // but for simplicity, we'll use a common formula for adults.
    // Formula source: Devine formula (modified for cm)
    let ibw;
    if (gender === 'male') {
      ibw = 50 + 0.91 * (height - 152.4);
    } else { // female
      ibw = 45.5 + 0.91 * (height - 152.4);
    }
    setIdealBodyWeight(ibw.toFixed(2));

    // 2. Calculate Protein Recommendation based on IBW and kidney stage
    let proteinGrams;
    if (kidneyStage === 'pre-dialysis') {
      // CKD Stage 1-5 (pre-dialysis): 0.6 - 0.8 g/kg IBW
      // Using 0.8 g/kg for a general guideline.
      proteinGrams = ibw * 0.8;
    } else { // on-dialysis
      // Hemodialysis/Peritoneal Dialysis: 1.2 - 1.4 g/kg IBW
      // Using 1.2 g/kg for a general guideline.
      proteinGrams = ibw * 1.2;
    }
    setRecommendedProtein(proteinGrams.toFixed(2));

    // 3. Calculate Calorie Recommendation based on IBW
    // General recommendation: 30-35 kcal/kg IBW for most adults
    // Using 30 kcal/kg for a general guideline.
    const caloriesKcal = ibw * 30;
    setRecommendedCalories(caloriesKcal.toFixed(2));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 flex items-center justify-center font-sans">
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-200">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-blue-800 mb-6">
          <span className="block text-xl sm:text-2xl text-blue-600 mb-2">โปรแกรมช่วยกำหนดอาหาร</span>
          ผู้ป่วยไตวาย
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4" role="alert">
            <strong className="font-bold">ข้อผิดพลาด!</strong>
            <span className="block sm:inline ml-2">{error}</span>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label htmlFor="height" className="block text-gray-700 text-sm font-semibold mb-2">ส่วนสูง (ซม.):</label>
            <input
              type="number"
              id="height"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              placeholder="เช่น 170"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
            />
          </div>
          <div>
            <label htmlFor="weight" className="block text-gray-700 text-sm font-semibold mb-2">น้ำหนัก (กก.):</label>
            <input
              type="number"
              id="weight"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              placeholder="เช่น 65"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
            />
          </div>
          <div>
            <label htmlFor="age" className="block text-gray-700 text-sm font-semibold mb-2">อายุ (ปี):</label>
            <input
              type="number"
              id="age"
              value={ageYears}
              onChange={(e) => setAgeYears(e.target.value)}
              placeholder="เช่น 45"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">เพศ:</label>
            <div className="flex gap-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={gender === 'male'}
                  onChange={(e) => setGender(e.target.value)}
                  className="form-radio h-5 w-5 text-blue-600 rounded-full"
                />
                <span className="ml-2 text-gray-800">ชาย</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={gender === 'female'}
                  onChange={(e) => setGender(e.target.value)}
                  className="form-radio h-5 w-5 text-pink-600 rounded-full"
                />
                <span className="ml-2 text-gray-800">หญิง</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">ระยะโรคไต:</label>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="kidneyStage"
                  value="pre-dialysis"
                  checked={kidneyStage === 'pre-dialysis'}
                  onChange={(e) => setKidneyStage(e.target.value)}
                  className="form-radio h-5 w-5 text-green-600 rounded-full"
                />
                <span className="ml-2 text-gray-800">ยังไม่ฟอกไต</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="kidneyStage"
                  value="on-dialysis"
                  checked={kidneyStage === 'on-dialysis'}
                  onChange={(e) => setKidneyStage(e.target.value)}
                  className="form-radio h-5 w-5 text-purple-600 rounded-full"
                />
                <span className="ml-2 text-gray-800">ฟอกไตแล้ว</span>
              </label>
            </div>
          </div>

          <button
            onClick={calculateDiet}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
          >
            คำนวณ
          </button>
        </div>

        {(recommendedProtein !== null && recommendedCalories !== null && idealBodyWeight !== null) && (
          <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg shadow-inner">
            <h2 className="text-xl font-bold text-blue-700 mb-4">ผลการคำนวณเบื้องต้น</h2>
            <p className="text-gray-800 mb-2">
              <span className="font-semibold">น้ำหนักตัวที่ควรจะเป็น (IBW):</span> {idealBodyWeight} กก.
            </p>
            <p className="text-gray-800 mb-2">
              <span className="font-semibold">โปรตีนที่แนะนำ:</span> {recommendedProtein} กรัม/วัน
              <span className="text-sm text-gray-600 ml-2">(ตาม IBW และระยะโรคไต)</span>
            </p>
            <p className="text-gray-800 mb-2">
              <span className="font-semibold">แคลอรี่ที่แนะนำ:</span> {recommendedCalories} กิโลแคลอรี่/วัน
              <span className="text-sm text-gray-600 ml-2">(ตาม IBW)</span>
            </p>
          </div>
        )}

        <div className="mt-8 text-center text-sm text-gray-600 p-4 border-t border-gray-200 pt-4">
          <p className="font-bold text-red-600 mb-2">ข้อจำกัดความรับผิดชอบ:</p>
          <p>
            เครื่องมือนี้เป็นเพียง **แนวทางเบื้องต้น** เท่านั้น และ **ไม่สามารถใช้ทดแทนคำแนะนำจากแพทย์ นักกำหนดอาหาร หรือผู้เชี่ยวชาญทางการแพทย์ได้เด็ดขาด**
            การกำหนดอาหารสำหรับผู้ป่วยไตวายมีความซับซ้อนและต้องพิจารณาปัจจัยหลายอย่าง เช่น ระยะของโรคไต, ภาวะสุขภาพอื่นๆ, ยาที่ใช้, และการตอบสนองต่อการรักษาของแต่ละบุคคล
            **โปรดปรึกษาผู้เชี่ยวชาญเพื่อวางแผนการดูแลสุขภาพและโภชนาการที่เหมาะสมกับคุณที่สุด**
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;


