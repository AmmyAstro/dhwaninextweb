'use client';
import TarotBase from './Tarotbase';
import { tarotData } from './tarotData';

export default function Tarotwish() {
    return <TarotBase config={tarotData.wish} />;
}