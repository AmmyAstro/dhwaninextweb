'use client';
import TarotBase from './Tarotbase';
import { tarotData } from './tarotData';

export default function Tarotpred() {
    return <TarotBase config={tarotData.prediction} />;
}