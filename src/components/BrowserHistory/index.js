import './index.css'

import {Component} from 'react'

const initialHistoryList = [
  {
    id: 0,
    timeAccessed: '07:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/instagram-img.png',
    title: 'Instagram',
    domainUrl: 'instagram.com',
  },
  {
    id: 1,
    timeAccessed: '05:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/twitter-img.png',
    title: 'Twitter. It’s what’s happening / Twitter',
    domainUrl: 'twitter.com',
  },
  {
    id: 2,
    timeAccessed: '04:35 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/facebook-img.png',
    title: 'Facebook – log in or sign up',
    domainUrl: 'facebook.com',
  },
  {
    id: 3,
    timeAccessed: '04:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/linkedin-img.png',
    title: 'LinkedIn: Log In or Sign Up',
    domainUrl: 'linkedin.com',
  },
  {
    id: 4,
    timeAccessed: '04:00 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/hashnode-img.png',
    title: 'Hashnode: Everything you need to start blogging as a developer!',
    domainUrl: 'hashnode.com',
  },
  {
    id: 5,
    timeAccessed: '03:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/github-img.png',
    title: 'GitHub: Where the world builds software · GitHub',
    domainUrl: 'github.com',
  },

  {
    id: 6,
    timeAccessed: '02:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/react-img.png',
    title: 'React – A JavaScript library for building user interfaces',
    domainUrl: 'reactjs.org',
  },
  {
    id: 7,
    timeAccessed: '01:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/stackoverflow-img.png',
    title: 'Stack Overflow - Where Developers Learn, Share, & Build Careers',
    domainUrl: 'stackoverflow.com',
  },

  {
    id: 8,
    timeAccessed: '09:25 AM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/gmail-img.png',
    title: 'Gmail',
    domainUrl: 'mail.google.com',
  },
  {
    id: 9,
    timeAccessed: '09:00 AM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/google-img.png',
    title: 'Google',
    domainUrl: 'google.com',
  },
]

const HistoryItem = props => {
  const {hi, di, si} = props
  const {id, timeAccessed, logoUrl, title, domainUrl} = hi
  const del = () => {
    di(id)
  }
  const aoc = () => {
    si(title)
  }
  return (
    <li className="conta">
      <div className="cnt" onClick={aoc}>
        <p className="time">{timeAccessed}</p>
        <img src={logoUrl} className="limg" alt="domain logo" />
        <p className="mp">{title}</p>
        <p className="dp">{domainUrl}</p>
      </div>
      <button className="btn" type="button" data-testid="delete" onClick={del}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/delete-img.png "
          className="del"
          alt="delete"
        />
      </button>
    </li>
  )
}

let filtered = initialHistoryList

class BrowserHistory extends Component {
  state = {searchInput: '', hl: initialHistoryList, mi: ''}

  oc = event => {
    const s = event.target.value
    const hf = filtered.filter(i =>
      i.title.toLowerCase().includes(s.toLowerCase()),
    )
    this.setState({searchInput: s})
    this.setState({hl: hf})
  }

  di = id => {
    filtered = filtered.filter(i => i.id !== id)
    this.setState({hl: filtered})
  }

  si = value => {
    this.setState({mi: value})
  }

  render() {
    const {searchInput, hl, mi} = this.state
    return (
      <div className="bgc">
        <div className="head">
          <img
            src="https://assets.ccbp.in/frontend/react-js/history-website-logo-img.png "
            className="himg"
            alt="app logo"
          />
          <div className="sc">
            <img
              className="simg"
              src="https://assets.ccbp.in/frontend/react-js/search-img.png "
              alt="search"
            />
            <input
              type="search"
              className="input"
              placeholder="Search history"
              value={searchInput}
              onChange={this.oc}
            />
          </div>
        </div>
        <div className="con">
          {hl.length > 0 ? (
            <ul className="cont">
              {hl.map(hi => (
                <HistoryItem key={hi.id} hi={hi} di={this.di} si={this.si} />
              ))}
            </ul>
          ) : (
            <p className="bp">There is no history to show</p>
          )}
        </div>
      </div>
    )
  }
}

export default BrowserHistory
