var React = require('react');

import IframeLayout from './layouts/iframe.jsx'
import BirdwalkerComponent from './birdwalkercomponent.jsx'
import PageHeading from './pageheading.jsx'

var moment = require('moment')

class Family extends BirdwalkerComponent {
  constructor(props) {
    super(props);
  }

  latinNameFromEbirdFamily(inString) {
    return inString.replace(/(.*)\((.*)\)/, '$1')
  }

  render() {
    return (
      <IframeLayout>
        {this.generateSpeciesList(this.props.sightingList, false)}
      </IframeLayout>
    )
  }
}

export default Family
