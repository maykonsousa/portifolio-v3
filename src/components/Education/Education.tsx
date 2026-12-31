import { getTranslations } from "next-intl/server";
import { Card, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { FiAward, FiBookOpen, FiExternalLink } from "react-icons/fi";

type EducationDegree = {
  title: string;
  institution: string;
  period: string;
  status?: string;
  description: string;
};

type CertificationItem = {
  title: string;
  issuer: string;
  category: string;
  url: string;
};

export const Education = async () => {
  const t = await getTranslations("education");
  const degrees = t.raw("degrees") as EducationDegree[];
  const certifications = t.raw("certifications") as CertificationItem[];

  return (
    <section id="education" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground dark:text-white">
              {t("title")}
            </h2>
            <p className="text-foreground/80 dark:text-white/90 text-lg max-w-2xl mx-auto">
              {t("subtitle")}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Formação Acadêmica */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <FiBookOpen className="h-5 w-5 text-primary dark:text-emerald-400" />
                <h3 className="text-2xl font-semibold text-foreground dark:text-white">
                  {t("academicTitle")}
                </h3>
              </div>

              <div className="space-y-4">
                {degrees.map((degree) => (
                  <Card key={degree.title} shadow="soft" interactive="hover">
                    <CardContent className="p-5">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <h4 className="font-semibold text-foreground dark:text-white">
                          {degree.title}
                        </h4>
                        {degree.status && (
                          <Badge variant="default" className="text-xs">
                            {degree.status}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-primary dark:text-emerald-400 font-medium mb-2">
                        {degree.institution} · {degree.period}
                      </p>
                      <p className="text-sm text-foreground/75 dark:text-white/80 leading-relaxed">
                        {degree.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Certificações */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <FiAward className="h-5 w-5 text-primary dark:text-emerald-400" />
                <h3 className="text-2xl font-semibold text-foreground dark:text-white">
                  {t("certificationsTitle")}
                </h3>
              </div>

              <div className="space-y-3">
                {certifications.map((cert) => (
                  <Card key={cert.title} shadow="soft" interactive="hover">
                    <CardContent className="p-4 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <Badge variant="secondary" className="text-xs">
                            {cert.category}
                          </Badge>
                          <span className="text-xs text-foreground/60 dark:text-white/60">
                            {cert.issuer}
                          </span>
                        </div>
                        <h4 className="font-medium text-sm md:text-base text-foreground dark:text-white leading-snug">
                          {cert.title}
                        </h4>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        href={cert.url}
                        target="_blank"
                        className="shrink-0"
                      >
                        <FiExternalLink className="h-4 w-4 mr-1" />
                        {t("verifyLabel")}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
