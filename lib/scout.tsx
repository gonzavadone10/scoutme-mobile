import React, {createContext,useContext,useEffect,useState,useCallback} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from 'expo-router';
export type User={id:number;nombreCompleto:string;email:string;role:string};
type Session={token:string;user:User;expires:number};
export class ApiError extends Error {constructor(public status:number,message:string){super(message)}}
export async function api<T=any>(path:string,method='GET',body?:unknown,token?:string):Promise<T>{
 const r=await fetch('https://scoutmeweb.online/api'+path,{method,headers:{Accept:'application/json',...(body!==undefined?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{})});
 if (r.status === 204) return undefined as T; const data=await r.json().catch(()=>null); if(!r.ok)throw new ApiError(r.status,data?.message||'Error HTTP '+r.status); if(data===null)throw new Error('Respuesta inválida del servidor'); return data;
}
const C=createContext<{session:Session|null;ready:boolean;login:(e:string,p:string)=>Promise<void>;logout:()=>Promise<void>;request:<T=any>(path:string,method?:string,body?:unknown)=>Promise<T>}>(null!);
export function AuthProvider({children}:{children:React.ReactNode}){const [session,set]=useState<Session|null>(null);const [ready,R]=useState(false);
 useEffect(()=>{AsyncStorage.getItem('scout-session').then(s=>{if(s){const v=JSON.parse(s);if(v.expires>Date.now())set(v);else return AsyncStorage.removeItem('scout-session')}}).catch(()=>{}).finally(()=>R(true))},[]);
 const logout=async()=>{set(null);await AsyncStorage.removeItem('scout-session')};
 const login=async(email:string,password:string)=>{const v=await api<{token:string;user:User}>('/auth/login','POST',{email:email.trim().toLowerCase(),password});if(!v.token||!v.user)throw new Error('Respuesta de sesión inválida');const s={...v,expires:Date.now()+8*3600000};await AsyncStorage.setItem('scout-session',JSON.stringify(s));set(s)};
 async function request<T=any>(path:string,method='GET',body?:unknown){if(!session||session.expires<=Date.now()){await logout();throw new Error('Debés iniciar sesión')}try{return await api<T>(path,method,body,session.token)}catch(e){if(e instanceof ApiError&&e.status===401)await logout();throw e}}
 return <C.Provider value={{session,ready,login,logout,request}}>{children}</C.Provider>}
export const useAuth=()=>useContext(C);
export type Player={id:number;usuario_id:number;nombre:string;posicion:string;club:string;pie:string;goles:number;asistencias:number;minutos:number;partidos:number;demo:boolean};
export function usePlayers(){const [players,set]=useState<Player[]>([]);const [error,E]=useState('');const [loading,L]=useState(true);useFocusEffect(useCallback(()=>{let active=true;L(true);E('');api<any[]>('/perfiles').then(rows=>Promise.all(rows.filter(r=>r.rol==='Jugador').map(async r=>{const stats=await api<any[]>('/estadisticas/'+r.perfil_id);return {id:Number(r.perfil_id),usuario_id:Number(r.usuario_id),nombre:r.nombre_completo,posicion:r.posicion||'Sin informar',club:r.club||'Sin informar',pie:r.pie_habil||'Sin informar',goles:Number(r.goles),asistencias:Number(r.asistencias),minutos:Number(r.minutos),partidos:stats.reduce((a,s)=>a+Number(s.partidos||0),0),demo:Boolean(Number(r.es_demo))}}))).then(v=>{if(active)set(v)}).catch(e=>{if(active){set([]);E(e.message)}}).finally(()=>{if(active)L(false)});return()=>{active=false}},[]));return {players,error,loading}}
