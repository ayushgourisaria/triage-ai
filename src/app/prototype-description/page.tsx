
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function PrototypeDescriptionPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8 space-y-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-4">
          Prototype Description
        </h1>
        <div className="space-y-6 text-muted-foreground">
          <p>
            This dashboard is a predictive triage and flow awareness prototype
            designed to fit into existing Emergency Department workflows. It
            presents a live, table-based view of the current ED census,
            enhanced with admission risk and priority signals derived from
            triage-time data.
          </p>
          <p>
            At a glance, ED staff can see who is waiting, who is being seen,
            how long patients have been in the department, and which patients
            are more likely to require admission, supporting flow management
            and early attention where it may matter most.
          </p>
          <p>
            Each patient row can be expanded inline to show key triage vitals
            and a brief, plain-language summary of why the patient is flagged.
            Also, a full patient page also available for deeper review when
            needed.
          </p>
          <p>
            The dashboard is intended to support situational awareness and
            prioritization, not automate clinical decisions. By organizing
            early signals already collected in the ED, it helps clinicians and
            flow staff quickly align on risk, workload, and next steps during
            busy shifts.
          </p>
        </div>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-4">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-2xl font-semibold">
            Proposed Backend
          </AccordionTrigger>
          <AccordionContent className="text-base">
            <Card className="border-none shadow-none">
              <CardContent className="pt-6 space-y-4 text-muted-foreground">
                <p>
                  The proposed backend is a predictive risk pipeline that
                  estimates the likelihood of hospital admission using data
                  already generated during routine ED care.
                </p>
                <p>
                  Models can be trained on historical ED data for either traditional
                  classification models or GenAI-assisted methods.
                </p>
                <div>
                  <h4 className="font-semibold text-card-foreground mb-2">
                    Primary data inputs include:
                  </h4>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Triage-time data available at patient arrival.</li>
                    <li>
                      Diagnostic and test data (e.g., labs, imaging such as
                      X-ray or MRI).
                    </li>
                    <li>
                      Data from prior ED visits and admissions, when available.
                    </li>
                  </ul>
                </div>
                <p>
                  As a patient’s ED encounter progresses, new data from
                  existing clinical systems can be ingested in near real time.
                </p>
                <p>
                  Admission risk (Low, Medium or High), likely drivers, and
                  AI-generated insights would be updated dynamically as
                  additional information becomes available, allowing risk
                  signals to evolve with the patient’s workup.
                </p>
                <div>
                  <h4 className="font-semibold text-card-foreground mb-2">
                    High-level system flow:
                  </h4>
                  <p className="pl-4">
                    Existing Clinical Data Systems → Prediction Pipeline →
                    Real-time Risk & Context Updates
                  </p>
                </div>
                <p>
                  The backend is intended to augment triage awareness and
                  operational decision-making, while remaining aligned with
                  existing ED workflows and clinical judgment.
                </p>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2">
          <AccordionTrigger className="text-2xl font-semibold">
            Sample Data used for Prototype
          </AccordionTrigger>
          <AccordionContent className="text-base">
            <Card className="border-none shadow-none">
              <CardContent className="pt-6 space-y-4 text-muted-foreground">
                <p>
                  The prototype is powered by a sample dataset representing a
                  point-in-time snapshot of an active Emergency Department. Each
                  record corresponds to one patient currently present in the ED
                  who has already undergone an initial triage assessment.
                </p>
                <p>
                  This dataset represents the final stage of the proposed system
                  flow: Existing Clinical Data Systems → Prediction Pipeline →
                  Real-time Risk & Context Updates.
                </p>
                <p>
                  The sample data reflects what would be available to users after
                  data from existing clinical systems has been processed by the
                  prediction pipeline, with admission risk, priority signals,
                  and explanatory summaries added on top of standard triage
                  information.
                </p>
                <div>
                  <h4 className="font-semibold text-card-foreground mb-2">
                    The selected data elements were intentionally limited to:
                  </h4>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      Information typically available at or shortly after triage.
                    </li>
                    <li>
                      Early clinical and operational signals already used in ED
                      workflows.
                    </li>
                  </ul>
                </div>
                <p>
                  This ensures the prototype remains clinically plausible,
                  workflow-aligned, and suitable for demonstrating how
                  predictive insights could be incorporated into existing ED
                  processes.
                </p>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-3">
          <AccordionTrigger className="text-2xl font-semibold">
            Data Columns
          </AccordionTrigger>
          <AccordionContent className="text-base">
            <div className="pt-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Patient and Encounter Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Patient Identifier:</strong> A synthetic, unique identifier representing a single ED encounter.</li>
                    <li><strong>Age:</strong> Patient age at the time of the ED visit.</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Triage Severity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                 <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Triage Acuity Level:</strong> Standard emergency severity classification indicating urgency, ranging from most critical to least urgent.</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Arrival Context</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Mode of Arrival:</strong> How the patient arrived at the ED (e.g., walk-in, ambulance).</li>
                    <li><strong>Arrival Time:</strong> Estimated time of arrival, used to understand flow and wait times.</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Prior Utilization History
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Previous ED Visits:</strong> Number of emergency visits in a defined historical period.</li>
                    <li><strong>Previous Hospital Admissions:</strong> Number of inpatient admissions in the same lookback window.</li>
                    <li><strong>Payer Category:</strong> Insurance or payment category, included as contextual information.</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Vital Signs at Triage
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                  <p>
                    Recorded during the initial triage assessment, these provide
                    an early snapshot of physiological stability:
                  </p>
                   <ul className="list-disc pl-6 space-y-2">
                    <li>Heart Rate</li>
                    <li>Blood Pressure</li>
                    <li>Respiratory Rate</li>
                    <li>Oxygen Saturation</li>
                    <li>Body Temperature</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Presenting Complaints</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                  <p>
                    Indicators capturing whether the patient presented with
                    high-risk symptoms, such as:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Chest pain</li>
                    <li>Shortness of breath</li>
                    <li>Altered mental status</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Operational Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Time in the ED:</strong> Duration since arrival at the snapshot time.</li>
                    <li><strong>Current Care Status:</strong> Whether the patient is waiting or actively being evaluated.</li>
                    <li><strong>Bed Assignment:</strong> Assigned ED bed, if applicable.</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Predictive Prototype Outputs (Mocked)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                  <p>
                    These fields represent outputs generated by the prediction
                    pipeline and are used for demonstration only:
                  </p>
                   <ul className="list-disc pl-6 space-y-2">
                    <li>Estimated Admission Risk</li>
                    <li>Risk Category (e.g., low, medium, high)</li>
                    <li>Recommended Priority Order to support flow and resource allocation</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Outcome (Reference Only)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Visit Outcome:</strong> Final ED disposition, included solely as reference for evaluation and not used as a real-time input.</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
