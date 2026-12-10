import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatTable, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatCellDef, MatCell, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow } from '@angular/material/table';
import { AmoritDataSource } from './periodic-elements-datasource';
import { ProfileDisplayComponent } from '../profile-display/profile-display.component';

@Component({
    selector: 'app-periodic-elements',
    templateUrl: './periodic-elements.component.html',
    styleUrls: ['./periodic-elements.component.css'],
    imports: [MatTable, MatSort, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatSortHeader, MatCellDef, MatCell, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow, MatPaginator, ProfileDisplayComponent]
})
export class PeriodicElementsComponent implements OnInit {
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  dataSource: AmoritDataSource;

  /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
  displayedColumns = ['id', 'name'];

  ngOnInit() {
    // The paginator and sort are static view queries, so they already exist here. Wiring the
    // data source up before the first render (and binding it in the template) lets the table
    // render in the same change detection pass, which OnPush components rely on.
    this.dataSource = new AmoritDataSource();
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }
}
