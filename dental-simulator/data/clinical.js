const CONTENT_VERSION='1.0';
const refs=[
 ['Doença periodontal · NIDCR','https://www.nidcr.nih.gov/health-info/gum-disease'],
 ['Higiene oral · NIDCR','https://www.nidcr.nih.gov/health-info/oral-hygiene'],
 ['Precauções padrão · CDC','https://www.cdc.gov/dental-infection-control/hcp/summary/standard-precautions.html'],
 ['Esterilização e desinfecção · CDC','https://www.cdc.gov/dental-infection-control/hcp/summary/sterilization-disinfection.html']
];
const clinical={
 version:CONTENT_VERSION,status:'Conteúdo educacional esquemático',
 objective:'Acompanhar o pedido do paciente e realizar uma limpeza ilustrativa no modelo.',
 anatomy:'Arcadas permanentes esquemáticas em numeração FDI.',
 scope:'Remoção ilustrativa de depósitos superficiais seguida de polimento no modelo.',
 limits:'Simulação simplificada para entretenimento e familiarização. Não ensina técnica operatória nem substitui treinamento supervisionado ou atendimento profissional.',
 profiles:[
  {name:'Marina',age:32,temper:'Ansiosa',complaint:'Quero fazer uma limpeza; minha gengiva fica sensível quando escovo.',inflammation:true,target:36},
  {name:'Caio',age:45,temper:'Tranquilo',complaint:'Quero fazer uma limpeza; sinto uma parte áspera mesmo depois de escovar.',inflammation:false,target:31}
 ],
 tools:{
  scaler:['Cureta','Use para remover os depósitos do dente.'],
  cup:['Taça de profilaxia','Use para polir depois de remover os depósitos.']
 },
 safety:['Higienizar as mãos','Colocar máscara e proteção ocular','Conferir instrumentos esterilizados']
};
const fdi=[...Array(8)].map((_,i)=>18-i).concat(Array.from({length:8},(_,i)=>21+i),Array.from({length:8},(_,i)=>48-i),Array.from({length:8},(_,i)=>31+i));
function toothName(n){const p=n%10;return (p<3?'Incisivo':p===3?'Canino':p<6?'Pré-molar':'Molar')+' · '+(n<30?'superior':'inferior')+' '+([1,4].includes(Math.floor(n/10))?'direito':'esquerdo')}
function defaultCase(index=0){const p=clinical.profiles[index];return {profile:index,patient:p.name,age:p.age,complaint:p.complaint,target:p.target,inflammation:p.inflammation}}
