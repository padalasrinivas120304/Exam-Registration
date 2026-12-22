import React, {useState} from 'react'
import {createRoot} from 'react-dom/client'
import {GraduationCap, ArrowRight, ArrowLeft, Check, Printer,
  CircleCheck, CalendarDays, BookOpen, UserRound} from 'lucide-react'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-500.css'
import '@fontsource/dm-sans/latin-700.css'
import './style.css'

const fields = [
  ['name','Full name','As on your student ID'],
  ['roll','Registration number','e.g. 23CS1042'],
  ['email','Email address','name@example.com'],
  ['phone','Mobile number','10 digits'],
  ['branch','Branch',['CSE','IT','ECE','EEE','Mechanical','Civil']],
  ['semester','Semester',['I','II','III','IV','V','VI','VII','VIII']]
]
const papers = [
  ['CS301','Web Development','08 Jan'],
  ['CS302','Database Systems','10 Jan'],
  ['CS303','Operating Systems','12 Jan'],
  ['CS304','Computer Networks','14 Jan'],
  ['CS305','Software Engineering','16 Jan'],
  ['CS306','Machine Learning','18 Jan']
]
const steps = ['Student details','Subject selection','Review & submit']
const empty = Object.fromEntries(fields.map(([k])=>[k,'']))
const key = 'exam-jan-2027:'

function validate(s) {
  const errors = {}
  if (!/^[\p{L}][\p{L}\p{M} .’'-]*$/u.test(s.name)
      || (s.name.match(/\p{L}/gu)||[]).length<2)
    errors.name = 'Enter a name with at least two letters.'
  if (!/^[A-Z0-9]{6,16}$/.test(s.roll) || !/\d/.test(s.roll))
    errors.roll = 'Use 6–16 letters or digits, including a digit.'
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(s.email))
    errors.email = 'Enter an address like name@example.com.'
  if (!/^[6-9]\d{9}$/.test(s.phone))
    errors.phone = 'Enter 10 digits starting with 6, 7, 8 or 9.'
  for (const [k,label,options] of fields.slice(4))
    if (!options.includes(s[k])) errors[k]='Select your '+label.toLowerCase()+'.'
  return errors
}

function Details({student,change,errors}) {
  return <div className="grid">
    {fields.map(([k,label,hint])=>
      <label key={k}>{label}
        {Array.isArray(hint)?
          <select value={student[k]} name={k} onChange={change}
            aria-invalid={!!errors[k]}>
            <option value="">Select {label.toLowerCase()}</option>
            {hint.map(x=><option key={x}>{x}</option>)}
          </select>:
          <input value={student[k]} name={k} onChange={change}
            type={k==='phone'?'tel':k==='email'?'email':'text'}
            placeholder={hint} maxLength={k==='phone'?15:80}
            aria-invalid={!!errors[k]}/>}
        {errors[k] && <small role="alert">{errors[k]}</small>}
      </label>)}
  </div>
}

function Subjects({ids,toggle}) {
  return <div className="grid">
    {papers.map(([code,title,date])=>
      <label key={code} className={'paper '+(ids.includes(code)?'on':'')}>
        <input type="checkbox" checked={ids.includes(code)}
          onChange={()=>toggle(code)}/>
        <span>{code}</span><b>{title}</b><em>{date} 2027</em>
      </label>)}
  </div>
}

function Summary({student,ids}) {
  return <>
    <h3><UserRound/>Student details</h3>
    <div className="grid summary">
      {fields.map(([k,label])=><div key={k}>{label}<b>{student[k]}</b></div>)}
    </div>
    <h3><BookOpen/>Selected subjects ({ids.length})</h3>
    {papers.filter(([code])=>ids.includes(code)).map(([code,title,date])=>
      <div className="row" key={code}>
        <span>{code}</span><b>{title}</b><em>{date} 2027</em>
      </div>)}
  </>
}

function Sidebar({step}) {
  return <aside>
    <strong><GraduationCap size={32}/>ExamDesk</strong>
    <h1>Examination<br/>registration</h1>
    <p><CalendarDays size={17}/>January 2027 session</p>
    <ol>{steps.map((title,i)=>
      <li key={title} className={i<=step?'active':''}>
        <i>{step>i?<Check size={16}/>:i+1}</i>{title}
      </li>)}</ol>
    <svg viewBox="0 0 360 160" aria-hidden="true">
      <circle cx="260" cy="70" r="55" fill="#ffffff0a"/>
      <path d="M25 143H335M39 135H321M50 126H310M55 60H305L180 7Z
        M80 53H280L180 17Z M55 65H305V72H55Z M55 121H305"/>
      {Array.from({length:7},(_,n)=>
        <path key={n} transform={'translate('+(65+36*n)+' 72)'}
          d="M0 0h14v5H0z M2 5v38h10V5 M0 43h14v6H0z"/>)}
    </svg>
  </aside>
}

function App() {
  const [step,go] = useState(0)
  const [student,set] = useState(empty)
  const [errors,mark] = useState({})
  const [ids,pick] = useState([])
  const [agreed,agree] = useState(false)
  const [message,warn] = useState('')
  const [ref,receipt] = useState('')
  function move(n) {
    warn(''); agree(false); go(n)
    window.scrollTo(0,0)
  }
  function change(e) {
    const {name,value} = e.target
    set({...student,[name]:value})
    mark({...errors,[name]:''})
    warn('')
  }
  function toggle(code) {
    warn('')
    pick(ids.includes(code)?ids.filter(c=>c!==code):[...ids,code])
  }
  function submit(e) {
    e.preventDefault()
    if (step===0) {
      const clean = Object.fromEntries(Object.entries(student)
        .map(([k,v])=>[k,v.trim()]))
      clean.roll = clean.roll.toUpperCase()
      const issues = validate(clean)
      mark(issues)
      if (Object.keys(issues).length) return
      set(clean); move(1)
    } else if (step===1) {
      if (!ids.length) return warn('Select at least one subject.')
      move(2)
    } else if (step===2) {
      if (!agreed) return warn('Confirm the details before submitting.')
      const token = key+student.roll
      try {
        if (sessionStorage.getItem(token))
          return warn('Already registered in this tab. Check your number.')
        const id = 'JAN27-'+student.roll
        sessionStorage.setItem(token,JSON.stringify({id,student,ids}))
        receipt(id); move(3)
      } catch {
        warn('Unable to save. Allow browser storage and try again.')
      }
    }
  }
  function restart() {
    set(empty); mark({}); pick([]); receipt(''); move(0)
  }
  return <main>
    <Sidebar step={step}/>
    <section>
      {step===3?<div className="receipt">
        <CircleCheck size={40} color="#07826a"/>
        <h2>Registration complete</h2>
        <p>January 2027 · Reference <b>{ref}</b></p>
        <Summary student={student} ids={ids}/>
        <footer>
          <button onClick={restart}>New registration</button>
          <button className="next" onClick={()=>window.print()}>
            <Printer/>Print receipt
          </button>
        </footer>
      </div>:<form onSubmit={submit} noValidate>
        <span>STEP 0{step+1} OF 03</span>
        <h2>{steps[step]}</h2>
        <p>{['Enter your academic and contact information. All fields are required.',
          'Choose one or more papers. Selected: '+ids.length+' of 6.',
          'Check each entry before you submit.'][step]}</p>
        {step===0 && <Details student={student} change={change}
          errors={errors}/>}
        {step===1 && <Subjects ids={ids} toggle={toggle}/>}
        {step===2 && <>
          <Summary student={student} ids={ids}/>
          <label className="confirm">
            <input type="checkbox" checked={agreed} onChange={e=>{
              agree(e.target.checked);warn('')
            }}/>I confirm my details and subject choices are correct.
          </label>
        </>}
        {message && <small role="alert">{message}</small>}
        <footer>
          {step>0 && <button type="button" onClick={()=>move(step-1)}>
            <ArrowLeft/>Back</button>}
          <button className="next">
            {['Choose subjects','Review registration','Submit registration'][step]}
            <ArrowRight/>
          </button>
        </footer>
      </form>}
      <div className="note">Demo portal · Records stay in this browser tab only.
        Use sample data.</div>
    </section>
  </main>
}
createRoot(document.getElementById('root')).render(<App/>)
