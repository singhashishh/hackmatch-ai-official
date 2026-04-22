import { useNavigate } from 'react-router-dom';
const BackButton = () => { const nav = useNavigate(); return <button onClick={()=>nav('/dashboard')} className='bg-white/5 p-2 rounded-xl text-[10px] text-white font-bold uppercase'>? Back</button> };
export default BackButton;
