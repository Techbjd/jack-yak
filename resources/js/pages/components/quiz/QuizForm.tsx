import { useForm, usePage } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import { EMAIL_PATTERN } from '@/lib/form-utils';
import { quizButton, quizNote } from '@/config/theme';
import {
    quizEndpoint,
    quizFormCopy,
    quizSegmentQuestions,
    quizSelectQuestions,
    type QuizAnswers,
} from '@/config/quiz';
import { siteRoutes } from '@/config/site';
import TextField from '@/components/forms/TextField';
import SelectField from '@/components/forms/SelectField';
import FormSuccess from '@/components/forms/FormSuccess';
import GuestNudge from '@/components/forms/GuestNudge';
import QuizSegmentField from './QuizSegmentField';
import type { PageProps } from '@/types';

interface QuizFormData {
    name: string;
    email: string;
    answers: QuizAnswers;
}

export default function QuizForm({ compact = false }: { compact?: boolean }) {
    const { auth, flash } = usePage<PageProps>().props;
    const user = auth?.user ?? null;

    const { data, setData, post, processing, errors, clearErrors } =
        useForm<QuizFormData>({
            name: user?.name ?? '',
            email: user?.email ?? '',
            answers: {},
        });

    const setAnswer = (id: string, value: string) => {
        setData('answers', { ...data.answers, [id]: value });
        clearErrors(`answers.${id}`);
    };

    const getError = (key: string): string | undefined => {
        const bag = errors as Record<string, string | undefined>;
        return bag[key] ?? bag[`answers.${key}`];
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!data.name.trim() || !EMAIL_PATTERN.test(data.email.trim())) {
            const firstBad = !data.name.trim() ? 'quiz-name' : 'quiz-email';
            document.getElementById(firstBad)?.focus();
            return;
        }
        post(quizEndpoint, {
            onError: (formErrors) => {
                const bag = formErrors as Record<string, string | undefined>;

                let firstErrorId: string | undefined;

                if (bag.name) {
                    firstErrorId = 'quiz-name';
                } else if (bag.email) {
                    firstErrorId = 'quiz-email';
                } else {
                    // Field order in the form: selects first, then segments.
                    const question = [
                        ...quizSelectQuestions,
                        ...quizSegmentQuestions,
                    ].find((q) => bag[`answers.${q.id}`]);

                    if (question) {
                        firstErrorId = `quiz-${question.id}`;
                    }
                }

                if (firstErrorId) {
                    document.getElementById(firstErrorId)?.focus();
                }
            },
        });
    };

    if (flash?.quizSuccess) {
        return (
            <FormSuccess
                tone="quiz"
                title={quizFormCopy.successTitle}
                message={
                    <>
                        {flash.quizSuccess} {quizFormCopy.savedFor}{' '}
                        {data.email || quizFormCopy.anonymousLabel}.
                    </>
                }
                primaryHref={siteRoutes.destinations}
                primaryLabel={quizFormCopy.browseLabel}
                linkHref={user ? siteRoutes.user : siteRoutes.login}
                linkLabel={
                    user ? quizFormCopy.activityLabel : quizFormCopy.signInLabel
                }
            />
        );
    }

    return (
        <form
            noValidate
            onSubmit={handleSubmit}
            className={cn(
                'divide-hairline flex w-full flex-col divide-y',
                compact && 'h-full',
            )}
        >
            {!user && !compact && (
                <GuestNudge
                    tone="quiz"
                    prefix={quizFormCopy.guestPrefix}
                    suffix={quizFormCopy.guestSuffix}
                />
            )}
            <div
                className={cn(
                    'grid grid-cols-1 gap-5 sm:grid-cols-2',
                    compact ? 'pb-4' : 'pb-7',
                )}
            >
                <TextField
                    id="quiz-name"
                    label={quizFormCopy.nameLabel}
                    type="text"
                    tone="quiz"
                    autoComplete="name"
                    placeholder={quizFormCopy.namePlaceholder}
                    value={data.name}
                    onChange={(value) => {
                        setData('name', value);
                        clearErrors('name');
                    }}
                    error={errors.name}
                />

                <TextField
                    id="quiz-email"
                    label={quizFormCopy.emailLabel}
                    type="email"
                    tone="quiz"
                    autoComplete="email"
                    placeholder={quizFormCopy.emailPlaceholder}
                    value={data.email}
                    onChange={(value) => {
                        setData('email', value);
                        clearErrors('email');
                    }}
                    error={errors.email}
                />
            </div>

            {quizSelectQuestions.map((q) => (
                <SelectField
                    key={q.id}
                    id={`quiz-${q.id}`}
                    label={q.question}
                    tone="quiz"
                    compact={compact}
                    placeholder={q.placeholder}
                    options={q.options}
                    value={data.answers[q.id] ?? ''}
                    onChange={(value) => setAnswer(q.id, value)}
                    error={getError(q.id)}
                />
            ))}

            {quizSegmentQuestions.map((q) => (
                <QuizSegmentField
                    key={q.id}
                    question={q}
                    value={data.answers[q.id]}
                    onChange={(value) => setAnswer(q.id, value)}
                    error={getError(q.id)}
                    compact={compact}
                />
            ))}

            <div
                className={cn(
                    'flex flex-col items-center',
                    compact ? 'pt-4' : 'pt-7',
                )}
            >
                <button
                    type="submit"
                    disabled={processing}
                    className={cn(quizButton, 'disabled:opacity-60')}
                >
                    {processing ? quizFormCopy.sending : quizFormCopy.submit}
                </button>
                <p
                    className={cn(
                        quizNote,
                        compact ? 'pt-2 text-center' : 'pt-4 text-center',
                    )}
                >
                    {quizFormCopy.note}
                </p>
            </div>
        </form>
    );
}
