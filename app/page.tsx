import ReferralForm from './components/ReferralForm'
import ResultsTable from './components/ResultsTable'
import { Toaster } from 'react-hot-toast'

export default async function Home() {
  // In a real app, you'd fetch initial results from your database
  const initialResults: any[] = []

  return (
    <main className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8 text-black">Referral Automation System</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-black">Create Referrals</h2>
          <ReferralForm />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-black">Results</h2>
          <ResultsTable accounts={initialResults} />
        </div>
      </div>

      <Toaster position="bottom-right" />
    </main>
  )
}