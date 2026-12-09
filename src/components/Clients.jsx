import React from 'react'
import { CLIENTS } from '../data/config.js'
import { Eyebrow } from './ui.jsx'

const SHAPES = ['M14 2a12 12 0 1 1 0 24a12 12 0 1 1 0-24z', 'M8 2h12a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6z', 'M14 2L26 26H2Z', 'M2 14L14 2L26 14L14 26Z']
const COLS = ['#E10613', '#315BFF', '#101014']

function Item({ c, i, hidden }) {
  const inner = c.logo
    ? <img src={c.logo} alt={c.name} loading="lazy" />
    : <><svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><path d={SHAPES[i % 4]} fill={COLS[i % 3]} /></svg>{c.name}{c.placeholder && <small>placeholder</small>}</>
  return c.url
    ? <a className="mq-item" href={c.url} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} aria-label={`${c.name} (opens in a new tab)`}>{inner}</a>
    : <span className="mq-item">{inner}</span>
}

export default function Clients() {
  return (
    <section className="clients" aria-labelledby="cl-h">
      <div className="wrap clients-top">
        <div>
          <Eyebrow>Selected clients &amp; collaborations</Eyebrow>
          <h2 id="cl-h" className="h3 rise">Good work travels. So do the brands we've worked with.</h2>
        </div>
      </div>
      <div className="mq" aria-label="Client logos">
        <div className="mq-track">
          {CLIENTS.map((c, i) => <Item key={i} c={c} i={i} />)}
          <div className="mq-dup" aria-hidden="true">{CLIENTS.map((c, i) => <Item key={i} c={c} i={i} hidden />)}</div>
        </div>
      </div>
    </section>
  )
}
