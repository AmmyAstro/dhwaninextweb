'use client';
import TarotBase from './Tarotbase';
import { tarotData } from './tarotData';

export default function Tarotyesno() {
    return <TarotBase config={tarotData.yesno} />;
}