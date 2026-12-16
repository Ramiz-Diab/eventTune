import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthContext } from '../context/Context'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, reload } from 'firebase/auth'
import { auth, db } from '../firebase/config'
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useContext(AuthContext)
  const [mode, setMode] = useState('login')
  const [role, setRole] = useState('user')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const getFirestoreUserData = async (userEmail) => {
    try {
      const usersRef = collection(db, 'Users')
      const q = query(usersRef, where('email', '==', userEmail))
      const querySnapshot = await getDocs(q)
      if (!querySnapshot.empty) {
        const docSnap = querySnapshot.docs[0]
        return { id: docSnap.id, ...docSnap.data() }
      }
      return null
    } catch (error) {
      console.error('Error:', error)
      return null
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      let firebaseUser
      if (mode === 'login') {
        const userCredential = await signInWithEmailAndPassword(auth, email, password)
        firebaseUser = userCredential.user
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password)
        firebaseUser = userCredential.user
        await updateProfile(firebaseUser, { displayName: name || (role === 'dj' ? 'DJ' : 'User') })
        await reload(firebaseUser)
      }

      const freshUser = auth.currentUser
      let firestoreData = null

      if (mode === 'login') {
        firestoreData = await getFirestoreUserData(freshUser.email)
      } else {
        firestoreData = {
          name: name || (role === 'dj' ? 'DJ' : 'User'),
          email: freshUser.email,
          phone: phone,
          profileImage: '',
          role: role,
          createdAt: new Date().toISOString(),
        }
        await addDoc(collection(db, 'Users'), firestoreData)
      }

      const user = {
        id: freshUser.uid,
        name: firestoreData?.name || (role === 'dj' ? 'DJ' : 'User'),
        email: firestoreData?.email || freshUser.email,
        phone: firestoreData?.phone || '',
        profileImage: firestoreData?.profileImage || '',
        role: firestoreData?.role || role,
      }

      login(user)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 pt-24 pb-16">
      <motion.div
        initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
        animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
        className="liquid-glass rounded-[1.5rem] p-8 w-full max-w-md"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 liquid-glass rounded-full flex items-center justify-center">
            <span className="font-heading italic text-white text-lg">a</span>
          </div>
          <div>
            <h2 className="font-heading italic text-white text-xl tracking-tight">{mode === 'login' ? 'Welcome Back' : 'Join the Voyage'}</h2>
            <p className="text-xs text-white/40 font-body">{mode === 'login' ? 'Sign in to continue' : 'Create your account'}</p>
          </div>
        </div>

        {mode === 'register' && (
          <div className="mb-6">
            <p className="text-xs text-white/50 font-body mb-3">Select your path</p>
            <div className="flex gap-2">
              {[
                { value: 'user', label: 'Regular User', desc: 'Book services for events' },
                { value: 'dj', label: 'DJ / Business', desc: 'Manage your bookings' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`flex-1 rounded-full px-4 py-3 text-left transition-all ${role === opt.value ? 'liquid-glass-strong' : 'liquid-glass'}`}
                  onClick={() => setRole(opt.value)}
                >
                  <p className="text-sm font-medium text-white">{opt.label}</p>
                  <p className="text-[10px] text-white/50 font-body mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-[11px] text-white/50 font-body mb-1.5">Name</label>
                <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body placeholder-white/30 outline-none focus:border-white/20 transition-colors" />
              </div>
              <div>
                <label className="block text-[11px] text-white/50 font-body mb-1.5">Phone</label>
                <input type="tel" placeholder="Your phone number" value={phone} onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body placeholder-white/30 outline-none focus:border-white/20 transition-colors" />
              </div>
            </>
          )}
          <div>
            <label className="block text-[11px] text-white/50 font-body mb-1.5">Email</label>
            <input type="email" placeholder="email@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body placeholder-white/30 outline-none focus:border-white/20 transition-colors" />
          </div>
          <div>
            <label className="block text-[11px] text-white/50 font-body mb-1.5">Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body placeholder-white/30 outline-none focus:border-white/20 transition-colors" />
          </div>

          {error && <p className="text-xs text-red-300 text-center font-body">{error}</p>}

          <button type="submit"
            className="w-full h-12 liquid-glass-strong rounded-full text-sm font-medium text-white font-body transition-all hover:opacity-90">
            {mode === 'login' ? 'Continue' : 'Create Account'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button type="button" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}
            className="text-xs text-white/40 hover:text-white font-body transition-colors">
            {mode === 'login' ? "Don't have an account? Register" : 'Already have an account? Sign in'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
