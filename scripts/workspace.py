"""Descriptive statistics for the pinned GBIF time series."""
import csv
import io
import json
from statistics import mean, median, pstdev


def statistics_table(site):
    rows = json.loads((site/'years34.json').read_text())['rows']
    output = io.StringIO()
    writer = csv.writer(output, lineterminator='\n')
    writer.writerow('series_id start_year end_year years total mean median population_sd min max annual_slope'.split())
    for key, values in sorted(rows.items()):
        assert len(values)==10 and all(type(v) is int and v>=0 for v in values)
        slope=sum((i-4.5)*v for i,v in enumerate(values))/82.5
        writer.writerow([key,2016,2025,10,sum(values),mean(values),median(values),
                         round(pstdev(values),6),min(values),max(values),round(slope,6)])
    return output.getvalue().encode()
