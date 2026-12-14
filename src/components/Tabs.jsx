import { Children, useId, useRef, useState } from "react"

function Tab({ children }) {
  return children
}

export default function Tabs({ children }) {
  const tabs = Children.toArray(children)
  const [activeTab, setActiveTab] = useState(0)
  const buttons = useRef([])
  const id = useId()

  function handleKeyDown(event, index) {
    // Leave browser navigation and system shortcuts alone.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    let nextIndex
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length
    else if (event.key === "Home") nextIndex = 0
    else if (event.key === "End") nextIndex = tabs.length - 1
    else return

    event.preventDefault()
    setActiveTab(nextIndex)
    buttons.current[nextIndex]?.focus()
  }

  return (
    <div className="panel tabs">
      <div role="tablist" aria-label="Cocktail recipe information">
        {tabs.map((tab, index) => (
          <button key={tab.key} type="button" role="tab" id={`${id}-tab-${index}`}
            ref={(node) => { buttons.current[index] = node }}
            aria-selected={activeTab === index} aria-controls={`${id}-panel-${index}`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)} onKeyDown={(event) => handleKeyDown(event, index)}>
            {tab.props.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div key={tab.key} className="tab-content" role="tabpanel" id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`} hidden={activeTab !== index} tabIndex={0}>{tab}</div>
      ))}
    </div>
  )
}

Tabs.Tab = Tab
