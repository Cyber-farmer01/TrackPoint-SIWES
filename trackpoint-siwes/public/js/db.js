const TPDB = (() => {
  const storageKey = "trackpoint_demo_v1";
  const databaseName = "trackpoint_offline";
  const initial = {
    students:[
      {id:1,name:"Aisha Bello",matric:"SIW/24/001",track:"Cyber Security",cohort:"2026 Cohort A",status:"active",fingerprintEnrolled:true},
      {id:2,name:"Daniel Okafor",matric:"SIW/24/002",track:"Cyber Security",cohort:"2026 Cohort A",status:"active",fingerprintEnrolled:true},
      {id:3,name:"Fatima Yusuf",matric:"SIW/24/003",track:"Cyber Security",cohort:"2026 Cohort A",status:"active",fingerprintEnrolled:true},
      {id:4,name:"Emeka Nwosu",matric:"SIW/24/004",track:"Software Development",cohort:"2026 Cohort A",status:"active",fingerprintEnrolled:true},
      {id:5,name:"Maryam Sani",matric:"SIW/24/005",track:"Data Analysis",cohort:"2026 Cohort B",status:"active",fingerprintEnrolled:true}
    ],
    tutors:[
      {id:1,name:"Mr. Ibrahim",email:"ibrahim@trackpoint.edu",track:"Cyber Security"},
      {id:2,name:"Mrs. Grace",email:"grace@trackpoint.edu",track:"Software Development"}
    ],
    tracks:["Cyber Security","Software Development","Data Analysis"],
    cohorts:[
      {id:1,name:"2026 Cohort A",duration:3,startDate:"2026-01-05",meetingDays:["Mon","Wed","Fri"],status:"active"},
      {id:2,name:"2026 Cohort B",duration:6,startDate:"2026-02-03",meetingDays:["Tue","Thu","Sat"],status:"active"}
    ],
    settings:{sessionHours:2,graceMinutes:30,lockMode:"session_end"},
    sessions:[],attendance:[],queue:[],audit:[],role:"tutor",user:"Mr. Ibrahim"
  };

  function clone(value){return JSON.parse(JSON.stringify(value));}
  function mergeState(saved){
    return {
      ...clone(initial),
      ...saved,
      cohorts:saved.cohorts||clone(initial.cohorts),
      audit:saved.audit||[],
      settings:saved.settings||clone(initial.settings),
      queue:saved.queue||[],
      sessions:saved.sessions||[],
      attendance:saved.attendance||[]
    };
  }
  function loadLocal(){
    try{
      const saved=JSON.parse(localStorage.getItem(storageKey));
      return saved?mergeState(saved):clone(initial);
    }catch{return clone(initial);}
  }

  let state=loadLocal();
  let database=null;

  function persist(){
    try{localStorage.setItem(storageKey,JSON.stringify(state));}catch(error){console.warn("Local storage fallback could not save:",error);}
    if(database){
      try{
        const tx=database.transaction("app_state","readwrite");
        tx.objectStore("app_state").put({key:"main",value:state});
      }catch(error){console.warn("IndexedDB write failed:",error);}
    }
  }

  const ready=new Promise(resolve=>{
    if(!("indexedDB" in window)){resolve(false);return;}
    let request;
    try{request=indexedDB.open(databaseName,1);}catch{resolve(false);return;}
    request.onupgradeneeded=()=>{
      const db=request.result;
      if(!db.objectStoreNames.contains("app_state"))db.createObjectStore("app_state",{keyPath:"key"});
    };
    request.onsuccess=()=>{
      database=request.result;
      const tx=database.transaction("app_state","readonly");
      const getRequest=tx.objectStore("app_state").get("main");
      getRequest.onsuccess=()=>{
        if(getRequest.result?.value)state=mergeState(getRequest.result.value);
        persist();
        resolve(true);
      };
      getRequest.onerror=()=>{persist();resolve(false);};
    };
    request.onerror=()=>resolve(false);
  });

  function save(){persist();}
  function log(action,entity,details=""){
    state.audit.unshift({id:Date.now(),action,entity,details,actor:state.user,at:new Date().toISOString()});
    save();
  }

  return {
    get:()=>state,
    ready:()=>ready,
    save,
    reset:()=>{state=clone(initial);save();},
    addSession(session){state.sessions.unshift(session);save();},
    addAttendance(record){
      const old=state.attendance.find(x=>x.sessionId===record.sessionId&&x.studentId===record.studentId);
      if(old)Object.assign(old,record);else state.attendance.unshift(record);
      state.queue.push({uuid:globalThis.crypto?.randomUUID?.()||String(Date.now()),...record});
      save();
    },
    updateAttendance(id,patch){const record=state.attendance.find(x=>x.id===id);if(record)Object.assign(record,patch);save();},
    addStudent(student){student.id=Date.now();state.students.push(student);save();},
    addTutor(tutor){tutor.id=Date.now();state.tutors.push(tutor);save();},
    addCohort(cohort){cohort.id=Date.now();state.cohorts.push(cohort);save();},
    log,
    setRole(role){
      state.role=role;
      state.user=role==="admin"?"System Administrator":role==="student"?"Aisha Bello":"Mr. Ibrahim";
      save();
    }
  };
})();