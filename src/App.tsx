import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { DataPrivacySection } from './components/DataPrivacySection'
import { FeatureWalkthrough } from './components/FeatureWalkthrough'
import { WorkflowFlowSection } from './components/WorkflowFlowSection'
import { DemoSection } from './components/DemoSection'
import { DemoModal } from './components/DemoModal'
import { Footer } from './components/Footer'

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false)
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0)

  const handleSelectAiStudio = () => {
    setActiveFeatureIndex(3)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F9FA] text-[#0F172A]">
        <Navbar
          onOpenDemoModal={() => setDemoModalOpen(true)}
          onSelectAiStudio={handleSelectAiStudio}
        />

        <main>
          <HeroSection />
          <DataPrivacySection />
          <FeatureWalkthrough
            activeIndex={activeFeatureIndex}
            onChangeIndex={setActiveFeatureIndex}
            onOpenDemoModal={() => setDemoModalOpen(true)}
          />
          <WorkflowFlowSection />
          <DemoSection />
        </main>

        <Footer />
        <DemoModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
      </div>
    </MotionConfig>
  )
}
