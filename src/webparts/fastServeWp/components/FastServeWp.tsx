import * as React from 'react';
import styles from './FastServeWp.module.scss';
import { IFastServeWpProps } from './IFastServeWpProps';
import { escape } from '@microsoft/sp-lodash-subset';

export default class FastServeWp extends React.Component<IFastServeWpProps, {}> {
  public render(): React.ReactElement<IFastServeWpProps> {
    return (
      <div className={ styles.fastServeWp }>
        <div className={ styles.container }>
          <div className={ styles.row }>
            <div className={ styles.column }>
              <span className={ styles.title }>Welcome to SharePoint with Fast-Serve!</span>
              <p className={ styles.subTitle }>Customize SharePoint experiences using Web Parts.</p>
              <p className={ styles.description }>{escape(this.props.description)}</p>
              <a href="https://aka.ms/spfx" className={ styles.button }>
                <span className={ styles.label }>Learn more</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
