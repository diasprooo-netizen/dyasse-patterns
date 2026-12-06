import { AdSenseSlot } from '@/components/adsense-slot'

/** Backward-compatible name used by existing 12 guides and 6 public lessons. */
export function AdSenseReadyPlacement({placement}:{placement:'guide-mid'|'guide-end'|'academy-mid'}){
 return <AdSenseSlot placement={placement}/>
}
