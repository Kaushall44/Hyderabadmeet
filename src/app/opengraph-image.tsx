import { ImageResponse } from 'next/og';

export const alt = 'Hyderabad Meet | profiles and city guides';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between',padding:'68px 78px',background:'linear-gradient(120deg, #211519 0%, #3a131e 60%, #642c37 100%)',color:'#f1e5d9',fontFamily:'Georgia,serif'}}>
      <div style={{display:'flex',alignItems:'center',gap:18}}><div style={{width:56,height:56,border:'1px solid #d4af72',background:'#c8102e',display:'flex',alignItems:'center',justifyContent:'center',fontSize:21,fontFamily:'Arial,sans-serif',letterSpacing:-2}}>HM</div><span style={{fontSize:20,letterSpacing:5}}>HYDERABAD <b style={{color:'#d4af72',fontWeight:400}}>MEET</b></span></div>
      <div style={{display:'flex',flexDirection:'column'}}><div style={{fontSize:15,letterSpacing:5,color:'#d4af72',marginBottom:22}}>PROFILES · CITY GUIDES · LOCAL NOTES</div><div style={{display:'flex',flexDirection:'column',fontSize:78,lineHeight:.98,letterSpacing:-3}}>Meet the city<span>in <i style={{color:'#d79c93'}}>good company.</i></span></div></div>
      <div style={{display:'flex',justifyContent:'space-between',fontFamily:'Arial,sans-serif',fontSize:14,color:'#cfbbb0',letterSpacing:2}}><span>HYDERABAD, INDIA</span><span>HYDERABAD PROFILE DIRECTORY</span></div>
    </div>,
    {...size},
  );
}
