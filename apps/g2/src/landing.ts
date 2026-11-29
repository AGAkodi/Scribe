import './landing.css'

const judgeCode = import.meta.env.VITE_JUDGE_ACCESS_CODE
if (judgeCode) document.getElementById('judge-code')!.textContent = judgeCode
